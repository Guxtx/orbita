using System;
using System.IO;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

[assembly: System.Reflection.AssemblyVersion("1.1.0.0")]

internal sealed class Orbita : Form
{
    [STAThread]
    private static void Main()
    {
        Application.EnableVisualStyles();
        Application.Run(new Orbita());
    }

    private Orbita()
    {
        Text = "Órbita";
        Width = 1100;
        Height = 800;
        Icon = System.Drawing.Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        Shown += OpenApp;
    }

    private async void OpenApp(object sender, EventArgs args)
    {
        try
        {
            var view = new WebView2 { Dock = DockStyle.Fill };
            Controls.Add(view);
            var profile = Path.Combine(Environment.GetFolderPath(
                Environment.SpecialFolder.LocalApplicationData), "Orbita", "Perfil");
            var environment = await CoreWebView2Environment.CreateAsync(null, profile);
            await view.EnsureCoreWebView2Async(environment);
            view.CoreWebView2.SetVirtualHostNameToFolderMapping("orbita.example",
                Path.Combine(Application.StartupPath, "app"), CoreWebView2HostResourceAccessKind.Deny);
            view.CoreWebView2.Navigate("https://orbita.example/index.html");
        }
        catch (Exception error)
        {
            MessageBox.Show("Confira se o Microsoft Edge WebView2 Runtime está instalado.\n" +
                error.Message, "Órbita", MessageBoxButtons.OK, MessageBoxIcon.Error);
            Close();
        }
    }
}
