param([string]$Tools = "$env:LOCALAPPDATA\OrbitaBuild")
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $true
$root = Split-Path $PSScriptRoot
$out = Join-Path $Tools ("release-" + [guid]::NewGuid())
$java = (Get-Item "$Tools\jdk\*\bin\javac.exe").DirectoryName
$android = "$Tools\build-tools_r35_windows\android-15"
$platform = "$Tools\platform-35_r02\android-35\android.jar"
$webview = "$Tools\webview\lib\net462"
New-Item -ItemType Directory -Path $out | Out-Null
Push-Location $out
try {
    New-Item -ItemType Directory -Path app,app\assets,res\drawable,classes | Out-Null
    Copy-Item "$root\index.html","$root\app.js","$root\style.css" app
    Copy-Item "$root\assets\*.png" app\assets

    Add-Type -AssemblyName System.Drawing
    $art = [Drawing.Bitmap]::new("$out\app\assets\matematica.png")
    $square = $art.Clone([Drawing.Rectangle]::new(256,0,1024,1024),$art.PixelFormat)
    $icon = [Drawing.Bitmap]::new($square,192,192)
    $icon.Save("$out\res\drawable\orbita.png",[Drawing.Imaging.ImageFormat]::Png)
    $stream = [IO.File]::Create("$out\orbita.ico")
    try { [Drawing.Icon]::FromHandle($icon.GetHicon()).Save($stream) }
    finally { $stream.Dispose(); $icon.Dispose(); $square.Dispose(); $art.Dispose() }

    Copy-Item "$webview\Microsoft.Web.WebView2.Core.dll","$webview\Microsoft.Web.WebView2.WinForms.dll","$Tools\webview\runtimes\win-x64\native\WebView2Loader.dll" .
    & "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /target:winexe /platform:x64 /codepage:65001 /win32icon:orbita.ico /reference:Microsoft.Web.WebView2.Core.dll /reference:Microsoft.Web.WebView2.WinForms.dll "$PSScriptRoot\windows\Orbita.cs"
    & "$Tools\wix\candle.exe" -nologo "$PSScriptRoot\windows\Installer.wxs"
    & "$Tools\wix\light.exe" -nologo -out Orbita-Windows-x64.msi Installer.wixobj

    & "$android\aapt2.exe" compile --dir res -o resources.zip
    & "$android\aapt2.exe" link -I $platform --manifest "$PSScriptRoot\android\AndroidManifest.xml" -A app -o unsigned.apk resources.zip
    & "$java\javac.exe" -encoding UTF-8 -source 8 -target 8 -bootclasspath $platform -d classes "$PSScriptRoot\android\MainActivity.java"
    & "$java\jar.exe" cf classes.jar -C classes .
    & "$java\java.exe" -cp "$android\lib\d8.jar" com.android.tools.r8.D8 --lib $platform --min-api 26 classes.jar
    & "$android\aapt.exe" add unsigned.apk classes.dex
    & "$android\zipalign.exe" -f 4 unsigned.apk aligned.apk

    # Keep the Android signing identity outside the checkout across releases.
    $keys = "$env:USERPROFILE\.android\orbita"
    New-Item -ItemType Directory -Force $keys | Out-Null
    $store = "$keys\release.p12"
    $passwordFile = "$keys\password.dpapi"
    if (!(Test-Path $passwordFile) -and !(Test-Path $store)) {
        $bytes = [Security.Cryptography.RandomNumberGenerator]::GetBytes(32)
        $password = ConvertTo-SecureString ([Convert]::ToBase64String($bytes)) -AsPlainText -Force
        $password | ConvertFrom-SecureString | Set-Content $passwordFile
    }
    $password = Get-Content $passwordFile | ConvertTo-SecureString
    $env:ORBITA_SIGN_PASS = [Net.NetworkCredential]::new('', $password).Password
    if (!(Test-Path $store)) {
        & "$java\keytool.exe" -genkeypair -alias orbita -keyalg RSA -keysize 3072 -validity 12000 -dname 'CN=Orbita, O=Guxtx' -storetype PKCS12 -keystore $store -storepass:env ORBITA_SIGN_PASS
    }
    & "$java\java.exe" -jar "$android\lib\apksigner.jar" sign --ks $store --ks-pass env:ORBITA_SIGN_PASS --out Orbita-Android.apk aligned.apk
    & "$java\java.exe" -jar "$android\lib\apksigner.jar" verify --verbose Orbita-Android.apk
    Write-Output $out
} finally {
    Remove-Item Env:ORBITA_SIGN_PASS -ErrorAction SilentlyContinue
    Pop-Location
}
