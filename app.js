const bank = {
  math: [
    [
      [
        ["Quanto vale 3 + 4 × 2?", "14", "11", "10", 1, ["Faça a multiplicação primeiro. Depois some 3 a 8.", "A expressão é uma soma cujo segundo termo é o produto 4 × 2. Para somar 3 e 4 primeiro, seria preciso escrever (3 + 4) × 2, que vale 14."]],
        ["Qual é a metade de 3/4?", "3/8", "3/2", "1/4", 0, ["Multiplique 3/4 por 1/2 para obter 3/8.", "Imagine três quartos divididos ao meio. Cada novo pedaço vale 1/8 da unidade, e a metade de três quartos reúne três desses pedaços."]]
      ],
      [
        ["Um livro de R$ 80 tem 25% de desconto. Qual é o preço final?", "R$ 55", "R$ 65", "R$ 60", 2, ["O desconto é 80 ÷ 4 = 20 reais. O preço final é R$ 60.", "O preço original é a base da porcentagem. Como restam 75% do valor, também se pode multiplicar 80 por 0,75 para chegar a 60."]],
        ["Uma receita para 4 pessoas usa 300 g de farinha. Quanto usar para 6 pessoas?", "400 g", "450 g", "600 g", 1, ["Cada pessoa corresponde a 75 g. Para 6 pessoas, use 450 g.", "Este cálculo supõe porções iguais e uma receita que pode ser escalada proporcionalmente. A receita inteira é multiplicada pelo fator 6/4 = 1,5."]]
      ]
    ],
    [
      [
        ["Qual valor de x satisfaz 3x − 7 = 11?", "4", "6", "18", 1, ["Some 7 aos dois lados e divida por 3. Assim, x = 6.", "Somar ou dividir os dois membros pelo mesmo valor preserva a igualdade, desde que o divisor seja diferente de zero. Confira substituindo x = 6: 3 × 6 − 7 = 11."]],
        ["Qual é o coeficiente angular da reta que passa por (1, 2) e (3, 8)?", "2", "4", "3", 2, ["Divida a variação em y pela variação em x. O resultado é (8 − 2)/(3 − 1) = 3.", "Use a mesma ordem dos pontos nas duas diferenças. A inclinação 3 indica que, quando x aumenta uma unidade, y aumenta três ao longo dessa reta."]]
      ],
      [
        ["Um retângulo tem perímetro de 26 cm. Seu comprimento mede 3 cm a mais que a largura. Qual é sua área?", "40 cm²", "36 cm²", "48 cm²", 0, ["Os lados somam 13 cm. Com diferença de 3 cm, medem 5 cm e 8 cm, então a área é 40 cm².", "Se a largura vale L, o comprimento vale L + 3. Da equação 2L + 2(L + 3) = 26, obtemos 4L = 20, o que determina as duas dimensões."]],
        ["Ao lançar dois dados justos e independentes, qual é a probabilidade de a soma ser 7?", "1/12", "1/6", "1/7", 1, ["Há seis pares ordenados que somam 7 entre os 36 resultados equiprováveis.", "Para cada valor k do primeiro dado, o segundo precisa valer 7 − k. Todos os seis valores de k são possíveis, e pares como (1, 6) e (6, 1) contam separadamente."]]
      ]
    ],
    [
      [
        ["Qual é a derivada de x³ − 2x?", "3x² − 2", "x² − 2", "3x² − 2x", 0, ["Pela regra da potência, a derivada de x³ é 3x². A derivada de −2x é −2.", "A linearidade permite derivar cada termo separadamente. Como d(x)/dx = 1, o termo linear contribui com a constante −2 para a inclinação."]],
        ["Qual é o valor da integral de 2x no intervalo de 0 a 3?", "6", "9", "18", 1, ["Uma primitiva é x². A diferença entre os valores nos extremos é 9.", "Pelo teorema fundamental do cálculo, a integral é F(3) − F(0), com F(x) = x². Geometricamente, a região sob y = 2x é um triângulo de base 3 e altura 6."]]
      ],
      [
        ["Para x ≥ 0, qual valor de x minimiza f(x) = x² − 8x + 20?", "0", "8", "4", 2, ["A função pode ser escrita como (x − 4)² + 4, cujo menor valor acontece em x = 4.", "O quadrado é sempre maior ou igual a zero e se anula exatamente em x = 4. Como esse ponto está no domínio, temos um mínimo global de valor 4."]],
        ["A matriz diagonal diag(2, 3) é elevada à quarta potência. Qual é o determinante da matriz resultante?", "1296", "216", "97", 0, ["O determinante original é 2 × 3 = 6. O determinante da quarta potência é 6⁴ = 1296.", "A identidade usada é det(AB) = det(A)det(B). Também é possível elevar cada entrada diagonal à quarta potência e conferir que 16 × 81 = 1296."]]
      ]
    ]
  ],
  physics: [
    [
      [
        ["Como se chama o quantum de energia da luz?", "Elétron", "Fóton", "Próton", 1, ["A luz é quantizada em fótons. A energia de cada fóton é proporcional à frequência.", "A energia de um fóton de frequência f é E = hf, onde h é a constante de Planck. Ao absorver um fóton, a matéria recebe essa energia em um evento discreto."]],
        ["Um sistema tem dois resultados possíveis para uma certa medição. Um deles ocorre com probabilidade de 30%. Qual é a probabilidade do outro?", "30%", "50%", "70%", 2, ["Como os dois resultados cobrem todas as possibilidades, suas probabilidades somam 100%.", "Se p é a probabilidade do segundo resultado, então 0,30 + p = 1. Essa regra do complemento vale porque os dois resultados são mutuamente exclusivos e cobrem todas as possibilidades."]]
      ],
      [
        ["Se a frequência da luz dobra, o que acontece com a energia de cada fóton?", "Dobra", "Cai pela metade", "Permanece igual", 0, ["A energia de um fóton é E = hf. Se a frequência dobra, a energia também dobra.", "O fator h é constante, então E′/E = 2f/f = 2. A energia do feixe inteiro também depende de quantos fótons ele contém."]],
        ["Dois fótons viajam no vácuo. Um tem comprimento de onda de 400 nm e o outro de 800 nm. Qual tem maior frequência?", "O de 800 nm", "O de 400 nm", "Os dois têm a mesma frequência", 1, ["Como f = c/λ, o fóton de menor comprimento de onda tem maior frequência.", "No vácuo, ambos satisfazem fλ = c. O comprimento de onda de 400 nm é metade de 800 nm, por isso a frequência e a energia por fóton são duas vezes maiores."]]
      ]
    ],
    [
      [
        ["Em um estado quântico normalizado, a amplitude de um resultado é 1/2. Qual é a probabilidade desse resultado?", "50%", "12,5%", "25%", 2, ["Pela regra de Born, a probabilidade é o quadrado do módulo da amplitude.", "Aqui, |1/2|² = 1/4, ou 25%. Em uma base ortonormal completa, a normalização faz com que a soma desses quadrados seja igual a 1."]],
        ["Em uma caixa unidimensional de paredes infinitas, a energia é proporcional a n². Quanto vale E₃/E₁?", "3", "9", "6", 1, ["A razão entre os níveis n = 3 e n = 1 é 3²/1² = 9.", "Na mesma caixa, Eₙ = n²h²/(8mL²), em que m é a massa e L o comprimento. O fator comum cancela na razão e resta 3²/1²."]]
      ],
      [
        ["Um átomo passa de um nível de 5 eV para outro de 2 eV e emite um fóton. Qual é a energia desse fóton?", "3 eV", "7 eV", "2,5 eV", 0, ["A conservação da energia dá ao fóton a diferença entre os níveis, 5 − 2 = 3 eV.", "O átomo perde 3 eV. Se a transição emite um único fóton e o recuo é desprezado, essa energia sai com o fóton, cuja frequência satisfaz hf = 3 eV."]],
        ["Se uma partícula de massa fixa dobra o módulo de seu momento, como muda seu comprimento de onda de de Broglie?", "Dobra", "Cai pela metade", "Fica quatro vezes maior", 1, ["O comprimento de onda é λ = h/p. Como p dobra, λ cai pela metade.", "A expressão usa o módulo do momento: λ = h/|p|. A razão entre os comprimentos de onda depois e antes da mudança é |p|/(2|p|) = 1/2."]]
      ]
    ],
    [
      [
        ["Se os operadores A e B comutam, quanto vale o comutador [A, B] = AB − BA?", "AB", "2AB", "0", 2, ["Quando A e B comutam, AB = BA. Sua diferença é zero.", "O produto AB aplica primeiro B e depois A. Comutação significa que trocar essa ordem produz o mesmo resultado nos estados em que os dois produtos estão definidos."]],
        ["Qual é o valor esperado de energia em um estado com probabilidades 1/4 para 2 eV e 3/4 para 6 eV?", "5 eV", "4 eV", "6 eV", 0, ["A média ponderada é (1/4) × 2 + (3/4) × 6 = 5 eV.", "Cada medição retorna 2 eV ou 6 eV. O valor de 5 eV é a média prevista para muitas medições em sistemas igualmente preparados."]]
      ],
      [
        ["Duas alternativas indistinguíveis contribuem com amplitudes a e −a para o mesmo resultado. Qual é a probabilidade desse resultado?", "2|a|²", "0", "|a|²", 1, ["Somamos as amplitudes antes de calcular o quadrado do módulo. Aqui, elas se cancelam.", "Amplitudes de módulos iguais com diferença de fase π se cancelam: a + (−a) = 0. A coerência e a chegada ao mesmo resultado permitem somar amplitudes antes de elevar o módulo ao quadrado."]],
        ["Um sistema começa em (|0⟩ + |1⟩)/√2. Uma operação multiplica apenas |1⟩ por −1. Qual é a probabilidade de medir o estado inicial em uma base que o contém?", "100%", "50%", "0", 2, ["O produto interno entre (|0⟩ + |1⟩)/√2 e (|0⟩ − |1⟩)/√2 é zero. Portanto, a probabilidade é zero.", "Na projeção, os termos cruzados somem porque ⟨0|1⟩ = 0. Os termos restantes dão (1 − 1)/2, de modo que os dois estados são ortogonais."]]
      ]
    ]
  ]
};


const extra = {
  math: [
    [
      ["Quanto é 15% de 200?", "15", "30", "45", 1, ["Multiplique 200 por 15/100. O resultado é 30.", "Uma conta mental equivalente soma 10% de 200, que dá 20, com 5% de 200, que dá 10. As duas parcelas usam a mesma base de 200."]],
      ["Um tanque está com 2/3 da capacidade. Você retira 1/4 da água que está nele. Que fração da capacidade sobra?", "1/2", "5/12", "1/6", 0, ["Sobram 3/4 da água. Multiplique 3/4 por 2/3 para obter 1/2.", "A retirada de 1/4 tem por base a água presente. Por isso, subtrair diretamente 1/4 de 2/3 trataria esse quarto como fração da capacidade, que é outra quantidade."]]
    ],
    [
      ["Quais são as raízes de x² − 5x + 6 = 0?", "−2 e −3", "1 e 6", "2 e 3", 2, ["A expressão se fatora como (x − 2)(x − 3).", "Os números −2 e −3 somam −5 e têm produto 6. Para que o produto dos fatores seja zero, basta que x − 2 ou x − 3 seja zero."]],
      ["Uma urna tem 3 bolas azuis e 2 vermelhas. Sem reposição, qual a chance de tirar duas azuis?", "9/25", "3/10", "1/5", 1, ["A chance da primeira azul é 3/5. Depois, restam 2 azuis entre 4 bolas. Multiplique 3/5 por 2/4.", "O segundo fator é uma probabilidade condicional: P(segunda azul | primeira azul) = 2/4. Multiplicando por 3/5, obtemos 3/10."]]
    ],
    [
      ["Qual é a derivada de sen(x²)?", "cos(x²)", "2x sen(x²)", "2x cos(x²)", 2, ["A regra da cadeia multiplica a derivada externa cos(x²) pela derivada interna 2x.", "Defina u = x² e derive primeiro sen(u) em relação a u. O fator du/dx = 2x converte a taxa de variação em u na taxa de variação em x."]],
      ["Qual é a soma da série infinita 3 + 1,5 + 0,75 + …?", "4,5", "6", "9", 1, ["É uma série geométrica de razão 1/2. A soma vale 3/(1 − 1/2) = 6.", "A soma de n termos é 3[1 − (1/2)ⁿ]/[1 − 1/2]. Como (1/2)ⁿ tende a zero, as somas parciais convergem para 6."]]
    ]
  ],
  physics: [
    [
      ["O que representa |ψ(x)|² para uma partícula em uma dimensão?", "A densidade de probabilidade de posição", "A velocidade da partícula", "A energia da partícula", 0, ["A probabilidade de encontrar a partícula em um intervalo vem da integral de |ψ(x)|² nesse intervalo.", "A normalização exige que a integral de |ψ(x)|² em todo o espaço seja 1. O valor da densidade em um ponto descreve a concentração de probabilidade em torno dele."]],
      ["Uma medição tem três resultados possíveis. Dois têm probabilidades de 20% e 35%. Qual é a probabilidade do terceiro?", "55%", "45%", "15%", 1, ["Some as probabilidades conhecidas e subtraia de 100%. O resultado é 45%.", "Os dois resultados informados já ocupam juntos 55% da probabilidade total. Somando o terceiro valor, 20% + 35% + 45% = 100%."]]
    ],
    [
      ["Qual é a amplitude positiva de um resultado cuja probabilidade é 1/9?", "1/81", "1/9", "1/3", 2, ["A amplitude positiva é a raiz quadrada da probabilidade, √(1/9) = 1/3.", "Aqui, a restrição real positiva fixa a escolha 1/3. Em geral, a mesma probabilidade permite qualquer amplitude complexa de módulo 1/3."]],
      ["Uma caixa infinita unidimensional dobra de comprimento. Como muda a energia do estado fundamental?", "Cai para um quarto", "Cai pela metade", "Dobra", 0, ["Para a mesma massa e o mesmo número quântico, a energia é inversamente proporcional a L².", "O fundamental corresponde a n = 1. Ao substituir L por 2L com massa fixa, o denominador da energia passa a valer 4L², e a razão E′₁/E₁ é 1/4."]]
    ],
    [
      ["Um estado é multiplicado por uma fase global e^(iθ). Como mudam as probabilidades de medição?", "Todas aumentam", "Permanecem iguais", "Dependem de θ", 1, ["A fase global tem módulo 1. Ela não altera o quadrado do módulo das amplitudes.", "Cada amplitude de medição a vira e^(iθ)a, cujo quadrado do módulo continua sendo |a|². Uma fase relativa entre componentes, por outro lado, pode alterar a interferência."]],
      ["Um observável tem autovalores +1 e −1 com probabilidades de 3/4 e 1/4. Qual é sua variância?", "1/2", "1/4", "3/4", 2, ["O valor esperado é 1/2 e a média do quadrado é 1. Logo, a variância é 1 − (1/2)² = 3/4.", "Calcule ⟨A⟩ = (+1)(3/4) + (−1)(1/4) = 1/2. Como o quadrado de ambos os resultados é 1, vale ⟨A²⟩ = 1 e Var(A) = ⟨A²⟩ − ⟨A⟩²."]]
    ]
  ]
};
const newActivities = {
  math: [
    [
      [
        ["Qual é o menor múltiplo comum de 6 e 8?", "12", "24", "48", 1, ["24 é o primeiro número positivo divisível por 6 e por 8.", "Fatore 6 = 2 × 3 e 8 = 2³. Para ser divisível pelos dois, o múltiplo precisa conter 2³ e 3; o menor produto possível é 2³ × 3 = 24."]],
        ["Qual número decimal representa 7/20?", "0,07", "0,7", "0,35", 2, ["Multiplique numerador e denominador por 5. Assim, 7/20 = 35/100 = 0,35.", "Multiplicar a fração por 5/5 preserva seu valor. Como o denominador vira 100, a leitura é 35 centésimos, com dois algarismos após a vírgula."]]
      ],
      [
        ["Uma viagem tem 240 km. Após percorrer 3/8 do trajeto, quantos quilômetros faltam?", "150 km", "90 km", "120 km", 0, ["Foram percorridos 90 km. Subtraia esse valor dos 240 km totais.", "Outra forma é encontrar a fração restante, 1 − 3/8 = 5/8. Cada oitavo vale 240 ÷ 8 = 30 km, então cinco oitavos valem 150 km."]],
        ["A média de três notas precisa ser 8. As duas primeiras foram 7 e 9. Qual deve ser a terceira?", "7", "9", "8", 2, ["Para média 8, a soma deve ser 24. As duas primeiras somam 16, por isso faltam 8.", "Se x é a terceira nota, (7 + 9 + x)/3 = 8. Ao multiplicar a igualdade por 3, fica claro que a soma precisa ser 24."]]
      ]
    ],
    [
      [
        ["Se f(x) = 2x² − 3, quanto vale f(−2)?", "−11", "5", "1", 1, ["O quadrado de −2 é 4. Logo, f(−2) = 2 × 4 − 3 = 5.", "Os parênteses mostram que a base da potência é o número −2 inteiro. Como (−2) × (−2) = 4, a potência contribui com um valor positivo."]],
        ["Qual é o próximo termo da progressão geométrica 2, 6, 18, …?", "54", "36", "72", 0, ["Cada termo é três vezes o anterior. Multiplique 18 por 3.", "A razão é constante: 6/2 = 3 e 18/6 = 3. É essa razão que distingue a progressão geométrica de uma sequência com diferença constante."]]
      ],
      [
        ["Uma população de 500 microrganismos cresce 20% a cada hora. Quantos haverá após duas horas segundo esse modelo?", "700", "720", "750", 1, ["O crescimento compõe os fatores de cada hora. O resultado é 500 × 1,2² = 720.", "Na primeira hora o modelo passa de 500 para 600. O segundo aumento incide sobre 600, acrescentando 120 e gerando um crescimento acumulado de 44%."]],
        ["Uma escada de 13 m encostada em uma parede alcança 12 m de altura. A que distância da parede está a base?", "1 m", "7 m", "5 m", 2, ["Pelo teorema de Pitágoras, a distância ao quadrado é 13² − 12² = 25.", "A parede e o chão são os catetos do triângulo, e a escada é a hipotenusa. Como a distância é positiva, escolhemos a raiz +5 de d² = 25."]]
      ]
    ],
    [
      [
        ["Qual é o limite de sen(x)/x quando x tende a zero, com x em radianos?", "1", "0", "O limite não existe", 0, ["Próximo de zero, sen(x) se aproxima de x em primeira ordem, de modo que a razão tende a 1.", "Uma justificativa usa cos(x) ≤ sen(x)/x ≤ 1 para 0 < x < π/2, pela comparação de áreas no círculo unitário. O teorema do confronto dá o limite pela direita, e a razão é par."]],
        ["Qual é o determinante da matriz com linhas (2, 1) e (3, 4)?", "11", "8", "5", 2, ["O determinante é o produto da diagonal principal menos o da outra diagonal, 2 × 4 − 1 × 3 = 5.", "Para linhas (a, b) e (c, d), a fórmula é ad − bc. O resultado diferente de zero indica que a matriz é invertível."]]
      ],
      [
        ["A velocidade de um móvel é v(t) = 3t² em m/s. Qual é o deslocamento de t = 1 até t = 3 segundos?", "18 m", "26 m", "24 m", 1, ["Integre v(t). A diferença entre os valores de t³ nos extremos é 27 − 1 = 26 m.", "A velocidade é a derivada da posição, por isso sua integral devolve a variação da posição. Como a velocidade é positiva no intervalo, a distância percorrida também é 26 m."]],
        ["Um retângulo no primeiro quadrante tem lados sobre os eixos e vértice oposto à origem na reta y = 12 − 2x. Qual é sua maior área?", "24", "36", "18", 2, ["A área é x(12 − 2x) = 18 − 2(x − 3)². Seu máximo é 18, quando x = 3.", "O domínio geométrico é 0 ≤ x ≤ 6. A área tem derivada 12 − 4x, que se anula em x = 3, e segunda derivada −4, o que confirma o máximo no intervalo."]]
      ]
    ]
  ],
  physics: [
    [
      [
        ["Qual luz tem fótons de maior energia?", "A de maior frequência", "A de menor frequência", "A que contém mais fótons, seja qual for a frequência", 0, ["A energia individual é E = hf. A frequência determina a energia por fóton.", "Como h é constante e positiva, a razão das energias individuais é a razão das frequências. A quantidade de fótons influencia a energia total de um feixe."]],
        ["O que um padrão de interferência revela sobre a luz?", "Que toda luz tem a mesma frequência", "Que a luz pode apresentar comportamento ondulatório", "Que a luz só se propaga no ar", 1, ["A alternância entre regiões claras e escuras surge da superposição de ondas com fases diferentes.", "Em regiões onde as contribuições chegam em fase, elas se reforçam. Quando chegam em oposição de fase e têm módulos parecidos, o sinal diminui, formando franjas escuras."]]
      ],
      [
        ["Um detector registra 200 eventos. A probabilidade de um evento cair em uma região é 25%. Quantos eventos nessa região são esperados em média?", "25", "50", "75", 1, ["Multiplique 200 por 0,25. Uma contagem real pode variar em torno desse valor.", "Associe a cada evento um indicador que vale 1 se cair na região e 0 caso contrário. A linearidade do valor esperado permite somar as 200 médias individuais de 0,25."]],
        ["Na dupla fenda, quando as duas contribuições chegam em fase a um ponto da tela, o que ocorre?", "Interferência construtiva", "Cancelamento completo", "A frequência dobra", 0, ["Contribuições em fase se somam e podem produzir uma franja mais intensa.", "Com duas contribuições de mesmo módulo a, a soma em fase tem módulo 2a. Como a intensidade é proporcional ao quadrado desse módulo, ela pode ser quatro vezes a de uma contribuição isolada naquele ponto."], "double-slit"]
      ]
    ],
    [
      [
        ["Qual é a probabilidade associada à amplitude complexa i/√2?", "1/√2", "−1/2", "1/2", 2, ["O módulo de i é 1. A probabilidade é |i/√2|² = 1/2.", "Multiplique a amplitude pelo conjugado: (i/√2)(−i/√2) = −i²/2 = 1/2. Isso explica por que elevar a amplitude diretamente ao quadrado daria um sinal inadequado."]],
        ["Um fóton de 6 eV libera um elétron de um metal com função trabalho de 2 eV. Qual é a energia cinética máxima do elétron?", "4 eV", "3 eV", "8 eV", 0, ["No efeito fotoelétrico, a energia cinética máxima é a energia do fóton menos a função trabalho.", "A função trabalho é a energia mínima para liberar um elétron. Elétrons que perdem energia adicional antes de emergir podem sair com energia cinética menor que o máximo calculado."]]
      ],
      [
        ["Na caixa infinita, E₁ = 2 eV. Em uma transição de n = 3 para n = 2 com emissão de um fóton, qual é sua energia?", "6 eV", "10 eV", "18 eV", 1, ["Como Eₙ = n²E₁, os níveis são 18 eV e 8 eV. O fóton carrega a diferença, 10 eV.", "A energia de n = 3 é 9E₁ e a de n = 2 é 4E₁. Na transição, o sistema perde 5E₁ e tem frequência dada por hf = 10 eV."]],
        ["Dois resultados têm amplitudes proporcionais a 1 e 2, e são os únicos possíveis. Após normalização, qual é a probabilidade do segundo?", "2/3", "1/2", "4/5", 2, ["Os quadrados dos módulos estão na razão 1:4. Após dividir pela soma, o segundo tem probabilidade 4/5.", "Escreva as amplitudes como c e 2c. A normalização exige |c|² + |2c|² = 1, logo |c|² = 1/5 e a segunda probabilidade é 4/5."]]
      ]
    ],
    [
      [
        ["Para um sistema com estado de energia definida, qual é a variância da energia?", "0", "Igual à energia", "Igual ao quadrado da energia", 0, ["Toda medição de energia dá o mesmo autovalor nesse estado, portanto a variância é zero.", "Se H|ψ⟩ = E|ψ⟩, então ⟨H⟩ = E e ⟨H²⟩ = E². A definição Var(H) = ⟨H²⟩ − ⟨H⟩² dá zero."]],
        ["Qual propriedade de um operador unitário U garante que ele preserva normas?", "U² = 0", "U†U = I", "U† = 0", 1, ["Como U†U = I, o produto interno ⟨Uψ|Uψ⟩ é igual a ⟨ψ|ψ⟩.", "A norma quadrada após a transformação é ⟨ψ|U†U|ψ⟩. Substituir U†U por I recupera a norma inicial, de modo que estados normalizados continuam normalizados."]]
      ],
      [
        ["Um estado de dois qubits é (|00⟩ + |11⟩)/√2. Medindo ambos nessa base, qual é a probabilidade de obter bits diferentes?", "1/2", "1", "0", 2, ["O estado tem amplitude zero para |01⟩ e |10⟩. Só os resultados 00 e 11 podem ocorrer nessa base.", "Pela regra de Born, 00 e 11 têm probabilidade 1/2 cada, enquanto 01 e 10 têm probabilidade zero. Cada bit isolado é aleatório, mas os dois estão perfeitamente correlacionados nessa base."]],
        ["Um estado tem amplitudes 1/√2 e i/√2 na base {|0⟩, |1⟩}. Qual é a probabilidade de obter |+⟩ = (|0⟩ + |1⟩)/√2 na base {|+⟩, |−⟩}?", "1/2", "1", "0", 0, ["A amplitude de |+⟩ é (1 + i)/2. O quadrado do módulo é (1² + 1²)/4 = 1/2.", "Calcule a projeção ⟨+|ψ⟩ e multiplique pelo conjugado: (1 + i)(1 − i)/4 = 1/2. Para |−⟩, a projeção é (1 − i)/2, que também tem probabilidade 1/2."]]
      ]
    ]
  ]
};
const subjectNames = { math: "Matemática", physics: "Física quântica" };
const levelNames = ["Iniciante", "Intermediário", "Avançado"];
const guides = {
  math: [
    "Resolva multiplicações antes de somas. Em porcentagens, escreva p% como p/100. Para multiplicar frações, multiplique numeradores e denominadores.",
    "Em equações, faça a mesma operação nos dois lados. Para retas, a inclinação é a variação vertical dividida pela horizontal. Em probabilidades com reposição ou sem ela, confira se as chances mudam após a primeira escolha.",
    "Use a regra da cadeia para funções compostas. Para integrar em um intervalo, calcule a diferença entre os valores da primitiva nos extremos. Uma série geométrica converge quando o módulo da razão é menor que 1."
  ],
  physics: [
    "Fótons são quanta de luz. Sua energia obedece a E = hf e, no vácuo, frequência e comprimento de onda obedecem a fλ = c. As probabilidades de todos os resultados possíveis somam 1.",
    "Pela regra de Born, a probabilidade é o quadrado do módulo da amplitude. Em uma caixa unidimensional infinita, os níveis de energia são proporcionais a n²/L². O comprimento de onda de de Broglie é h/p.",
    "Use produtos internos para encontrar amplitudes em uma base de medição. Em interferência, some as amplitudes antes de calcular probabilidades. Para a variância, subtraia o quadrado da média da média dos quadrados."
  ]
};

for (const [subject, levels] of Object.entries(extra)) {
  levels.forEach((pair, level) => pair.forEach((activity, mode) => bank[subject][level][mode].push(activity)));
}

for (const [subject, levels] of Object.entries(newActivities)) {
  levels.forEach((modes, level) => {
    modes.forEach((items, mode) => bank[subject][level][mode].push(...items));
  });
}

const catalog = Object.entries(bank).flatMap(([subject, levels]) =>
  levels.flatMap((modes, level) =>
    modes.flatMap((activities, mode) =>
      activities.map((data, index) => ({
        id: [subject, level, mode, index].join("-"), subject, level, mode, data
      }))
    )
  )
);

const byId = (id) => document.getElementById(id);
const level = byId("level");
const question = byId("question");
const answers = byId("answers");
const feedback = byId("feedback");
const form = byId("answer-form");
const check = byId("check");
const next = byId("next");
const skip = byId("skip");
const review = byId("review");

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // As atividades continuam disponíveis durante a sessão.
  }
}

const masteredKey = "orbita-acertos-v1";
const mistakesKey = "orbita-revisao-v1";
const preferencesKey = "orbita-trilha-v1";

function loadIds(key) {
  const saved = readStorage(key, []);
  return new Set(catalog.filter(({ id }) => Array.isArray(saved) && saved.includes(id)).map(({ id }) => id));
}

const mastered = loadIds(masteredKey);
const mistakes = loadIds(mistakesKey);
const preferences = readStorage(preferencesKey, {});
let subject = Object.hasOwn(subjectNames, preferences.subject) ? preferences.subject : "math";
let mode = preferences.mode === 1 ? 1 : 0;
let position = 0;
let reviewQueue = null;
let checked = false;
level.selectedIndex = [0, 1, 2].includes(preferences.level) ? preferences.level : 0;

function activities() {
  return reviewQueue ?? catalog.filter((item) =>
    item.subject === subject && item.level === level.selectedIndex && item.mode === mode
  );
}

function showProgress() {
  const count = mastered.size;
  byId("score").textContent = count === 1 ? "1 acerto" : count + " acertos";
  byId("progress-text").textContent = count + " de " + catalog.length + " atividades respondidas corretamente.";
  const container = byId("subject-progress");
  container.replaceChildren();
  for (const [key, name] of Object.entries(subjectNames)) {
    const items = catalog.filter((item) => item.subject === key);
    const completed = items.filter(({ id }) => mastered.has(id)).length;
    const card = document.createElement("div");
    const label = document.createElement("div");
    label.className = "progress-label";
    const title = document.createElement("strong");
    title.textContent = name;
    const tally = document.createElement("span");
    tally.textContent = completed + " / " + items.length;
    label.append(title, tally);
    const bar = document.createElement("progress");
    bar.max = items.length;
    bar.value = completed;
    bar.setAttribute("aria-label", name);
    card.append(label, bar);
    container.append(card);
  }
  review.disabled = mistakes.size === 0;
  byId("review-count").textContent = mistakes.size === 0 ? "Nenhuma atividade pendente de revisão."
    : mistakes.size === 1 ? "1 atividade pendente de revisão." : mistakes.size + " atividades pendentes de revisão.";
}

function updateFilters() {
  for (const button of document.querySelectorAll("[data-subject]")) {
    button.setAttribute("aria-pressed", !reviewQueue && button.dataset.subject === subject);
  }
  for (const button of document.querySelectorAll("[data-mode]")) {
    button.setAttribute("aria-pressed", !reviewQueue && Number(button.dataset.mode) === mode);
  }
  byId("exit-review").hidden = !reviewQueue;
}

function renderQuestion() {
  const series = activities();
  const item = series[position];
  updateFilters();
  byId("guide-title").textContent = "Conceitos · " + subjectNames[item.subject];
  byId("guide-text").textContent = guides[item.subject][item.level];
  const [prompt, ...options] = item.data;
  const label = reviewQueue ? "Revisão" : item.mode ? "Desafio" : "Questão";
  byId("counter").textContent = label + " " + (position + 1) + " de " + series.length + " · " + levelNames[item.level];
  question.textContent = prompt;
  byId("question-figure").hidden = item.data[6] !== "double-slit";
  answers.replaceChildren();
  for (const [index, option] of options.slice(0, 3).entries()) {
    const row = document.createElement("label");
    row.className = "option";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = index;
    input.required = true;
    row.append(input, document.createTextNode(option));
    answers.append(row);
  }
  checked = false;
  check.disabled = true;
  feedback.textContent = "";
  delete feedback.dataset.result;
  next.hidden = true;
  skip.hidden = false;
}

function startPractice() {
  position = 0;
  reviewQueue = null;
  saveStorage(preferencesKey, { subject, mode, level: level.selectedIndex });
  renderQuestion();
}

function advance() {
  const size = activities().length;
  if (reviewQueue && position + 1 === size) {
    startPractice();
    question.focus();
    feedback.textContent = "Revisão concluída. " + byId("review-count").textContent;
    return;
  }
  position = (position + 1) % size;
  renderQuestion();
  question.focus();
}

for (const button of document.querySelectorAll("[data-subject]")) {
  button.addEventListener("click", () => {
    if (subject === button.dataset.subject && !reviewQueue) return;
    subject = button.dataset.subject;
    startPractice();
  });
}

for (const button of document.querySelectorAll("[data-mode]")) {
  button.addEventListener("click", () => {
    if (mode === Number(button.dataset.mode) && !reviewQueue) return;
    mode = Number(button.dataset.mode);
    startPractice();
  });
}

level.addEventListener("change", startPractice);
answers.addEventListener("change", () => { check.disabled = checked; });
skip.addEventListener("click", advance);
next.addEventListener("click", advance);
byId("exit-review").addEventListener("click", () => {
  startPractice();
  question.focus();
});
review.addEventListener("click", () => {
  if (!mistakes.size) return;
  reviewQueue = catalog.filter(({ id }) => mistakes.has(id));
  position = 0;
  renderQuestion();
  location.hash = "exercise";
  question.focus();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const selected = answers.querySelector(":checked");
  if (!selected || checked) return;
  checked = true;

  const item = activities()[position];
  const [, , , , correct, [solution, reasoning]] = item.data;
  const isCorrect = Number(selected.value) === correct;
  answers.children[correct].classList.add("correct");
  if (!isCorrect) selected.parentElement.classList.add("incorrect");
  const heading = document.createElement("strong");
  heading.textContent = isCorrect ? "Resposta correta!" : "Resposta correta: " + item.data[correct + 1];
  feedback.dataset.result = isCorrect ? "correct" : "incorrect";
  const calculation = document.createElement("p");
  calculation.textContent = solution;
  const detail = document.createElement("div");
  detail.className = "solution-detail";
  const detailTitle = document.createElement("b");
  detailTitle.textContent = "Entenda o raciocínio";
  const detailText = document.createElement("p");
  detailText.textContent = reasoning;
  detail.append(detailTitle, detailText);
  feedback.replaceChildren(heading, calculation, detail);

  if (isCorrect) {
    mastered.add(item.id);
    mistakes.delete(item.id);
  } else {
    mistakes.add(item.id);
  }
  saveStorage(masteredKey, [...mastered]);
  saveStorage(mistakesKey, [...mistakes]);
  showProgress();

  answers.querySelectorAll("input").forEach((input) => { input.disabled = true; });
  check.disabled = true;
  skip.hidden = true;
  const last = position + 1 === activities().length;
  next.textContent = last ? (reviewQueue ? "Concluir revisão" : "Recomeçar série ↻")
    : reviewQueue ? "Continuar revisão →" : mode ? "Próximo desafio →" : "Próxima questão →";
  next.hidden = false;
  next.focus();
});

function updateNavigation() {
  const target = location.hash === "#exercise" ? "#pratica" : location.hash || "#inicio";
  for (const link of document.querySelectorAll("nav a")) {
    if (link.hash === target) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

window.addEventListener("hashchange", updateNavigation);
updateNavigation();
showProgress();
renderQuestion();
