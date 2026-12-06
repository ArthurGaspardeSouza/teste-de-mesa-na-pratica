// Exercícios de cada parte
// codigo   = código que aparece com as linhas numeradas (opcional)
// resposta = índice da opção correta (começando do 0)
const exercicios = {
  1: [
    {
      texto: "Qual o valor de y depois da linha 3?",
      codigo: "let x = 7;\nlet y = x + 3;\nx = 2;",
      opcoes: ["5", "10", "2"],
      resposta: 1,
      explicacao: "y foi calculado na linha 2, quando x valia 7 (7 + 3 = 10). Mudar x depois não muda y."
    },
    {
      texto: "Qual o valor de a depois da linha 2?",
      codigo: "let a = 5;\na = a * 2;\na = a - 3;",
      opcoes: ["10", "7", "5"],
      resposta: 0,
      explicacao: "Na linha 2, a = 5 * 2 = 10. O 7 só aparece depois da linha 3."
    },
    {
      texto: "Faça o teste de mesa. Qual o valor de m no final?",
      codigo: "let n = 4;\nlet m = n;\nn = n + 1;\nm = m * n;",
      opcoes: ["16", "25", "20"],
      resposta: 2,
      explicacao: "n = 4, m = 4, depois n = 5 e por fim m = 4 * 5 = 20."
    },
    {
      texto: "Quais são os valores de a e b no final?",
      codigo: "let a = 1;\nlet b = 2;\na = b;\nb = a;",
      opcoes: ["a = 2 e b = 1", "a = 2 e b = 2", "a = 1 e b = 1"],
      resposta: 1,
      explicacao: "Na linha 3 a vira 2 e o 1 se perde. Na linha 4 b recebe o a, que já é 2."
    },
    {
      texto: "Qual o valor de r?",
      codigo: "let texto = \"5\";\nlet numero = 5;\nlet r = texto + numero;",
      opcoes: ["10", "\"55\"", "Dá erro"],
      resposta: 1,
      explicacao: "texto está entre aspas, então é texto. Texto + número junta os dois: \"55\"."
    },
    {
      texto: "Qual o valor de metade depois da linha 4?",
      codigo: "let total = 0;\ntotal = total + 10;\ntotal = total + 10;\nlet metade = total / 2;",
      opcoes: ["5", "20", "10"],
      resposta: 2,
      explicacao: "total vai de 0 para 10 e depois para 20. metade = 20 / 2 = 10."
    }
  ],
  2: [
    {
      texto: "Depois da linha 2, qual é a próxima linha executada?",
      codigo: "let x = 8;\nif (x > 10) {\n  x = x - 10;\n} else {\n  x = x + 10;\n}",
      opcoes: ["Linha 3", "Linha 5", "Linha 3 e depois a 5"],
      resposta: 1,
      explicacao: "8 > 10 é false, então o bloco do if (linha 3) é pulado e vai direto para o else (linha 5)."
    },
    {
      texto: "No mesmo código, qual o valor final de x?",
      codigo: "let x = 8;\nif (x > 10) {\n  x = x - 10;\n} else {\n  x = x + 10;\n}",
      opcoes: ["18", "-2", "8"],
      resposta: 0,
      explicacao: "Só a linha 5 é executada: x = 8 + 10 = 18."
    },
    {
      texto: "O que aparece na tela?",
      codigo: "let idade = 17;\nlet autorizado = true;\nif (idade >= 18 || autorizado) {\n  console.log(\"Pode entrar\");\n} else {\n  console.log(\"Não pode\");\n}",
      opcoes: ["Não pode", "Pode entrar"],
      resposta: 1,
      explicacao: "17 >= 18 é false, mas autorizado é true. Com || basta uma ser verdadeira."
    },
    {
      texto: "Qual o valor de msg no final?",
      codigo: "let temp = 25;\nlet msg = \"\";\nif (temp > 30) {\n  msg = \"quente\";\n} else if (temp > 20) {\n  msg = \"agradável\";\n} else {\n  msg = \"frio\";\n}",
      opcoes: ["\"quente\"", "\"frio\"", "\"agradável\""],
      resposta: 2,
      explicacao: "25 > 30 é false. 25 > 20 é true, então msg recebe \"agradável\" e o else é pulado."
    },
    {
      texto: "O que aparece na tela?",
      codigo: "let saldo = 50;\nlet valor = 80;\nif (saldo >= valor && valor > 0) {\n  saldo = saldo - valor;\n}\nconsole.log(saldo);",
      opcoes: ["-30", "50", "80"],
      resposta: 1,
      explicacao: "50 >= 80 é false, então o && dá false e a linha 4 não é executada. saldo continua 50."
    },
    {
      texto: "Esse código deveria mostrar \"Aprovado\" para nota 6 ou mais. Com qual valor de nota o teste de mesa mostra que ele está errado?",
      codigo: "if (nota > 6) {\n  console.log(\"Aprovado\");\n} else {\n  console.log(\"Reprovado\");\n}",
      opcoes: ["nota = 8", "nota = 6", "nota = 3"],
      resposta: 1,
      explicacao: "Com 6, a pergunta 6 > 6 dá false e mostra \"Reprovado\". O certo seria >=. Por isso vale sempre testar o valor do limite."
    }
  ],
  3: [
    {
      texto: "Qual o valor de soma depois da 2ª volta do laço?",
      codigo: "let soma = 0;\nfor (let i = 1; i <= 3; i++) {\n  soma = soma + i;\n}",
      opcoes: ["2", "3", "6"],
      resposta: 1,
      explicacao: "1ª volta: soma = 0 + 1 = 1. 2ª volta: soma = 1 + 2 = 3."
    },
    {
      texto: "No mesmo código, quantas vezes a condição i <= 3 é testada?",
      codigo: "let soma = 0;\nfor (let i = 1; i <= 3; i++) {\n  soma = soma + i;\n}",
      opcoes: ["4", "3", "5"],
      resposta: 0,
      explicacao: "É testada com i = 1, 2 e 3 (true) e mais uma vez com i = 4, quando dá false e o laço para."
    },
    {
      texto: "O que aparece na tela?",
      codigo: "let x = 1;\nwhile (x < 20) {\n  x = x * 3;\n}\nconsole.log(x);",
      opcoes: ["9", "20", "27"],
      resposta: 2,
      explicacao: "x vai de 1 para 3, 9 e 27. Com 27 a condição 27 < 20 é false e o laço para."
    },
    {
      texto: "Qual o valor de cont no final?",
      codigo: "let cont = 0;\nlet nums = [4, 9, 2, 7];\nfor (let i = 0; i < nums.length; i++) {\n  if (nums[i] > 5) {\n    cont++;\n  }\n}",
      opcoes: ["2", "3", "4"],
      resposta: 0,
      explicacao: "Só 9 e 7 são maiores que 5."
    },
    {
      texto: "Quando i vale 2, o valor de maior muda?",
      codigo: "let maior = 0;\nlet v = [3, 8, 5];\nfor (let i = 0; i < v.length; i++) {\n  if (v[i] > maior) {\n    maior = v[i];\n  }\n}",
      opcoes: ["Sim, vira 5", "Não, continua 8", "Sim, vira 3"],
      resposta: 1,
      explicacao: "Com i = 2, v[2] é 5. A pergunta 5 > 8 é false, então maior continua 8."
    },
    {
      texto: "Qual o valor de n quando o laço termina?",
      codigo: "let n = 10;\nlet voltas = 0;\nwhile (n > 0) {\n  n = n - 3;\n  voltas++;\n}",
      opcoes: ["0", "-2", "1"],
      resposta: 1,
      explicacao: "n vai de 10 para 7, 4, 1 e -2. Só com -2 a condição n > 0 fica falsa."
    }
  ],
  4: [
    {
      texto: "Qual é o erro desse código?",
      codigo: "let total = 0;\nlet i = 0;\nwhile (i < 5) {\n  total = total + i;\n}",
      opcoes: [
        "Faltou atualizar o i, então é um loop infinito",
        "total deveria começar em 1",
        "O while não aceita o sinal <"
      ],
      resposta: 0,
      explicacao: "Nada dentro do laço muda o i. Ele fica 0 para sempre e i < 5 nunca fica falso. Falta um i++."
    },
    {
      texto: "Por que esse código sempre mostra \"Senha certa\", qualquer que seja a senha?",
      codigo: "let senha = \"1234\";\nif (senha = \"0000\") {\n  console.log(\"Senha certa\");\n}",
      opcoes: [
        "Porque as duas senhas são iguais",
        "Porque o = guarda \"0000\" em senha em vez de comparar",
        "Porque faltou o else"
      ],
      resposta: 1,
      explicacao: "Um = só é atribuição. O certo é senha === \"0000\"."
    },
    {
      texto: "O que aparece na tela?",
      codigo: "let v = [10, 20, 30];\nconsole.log(v[3]);",
      opcoes: ["30", "undefined", "10"],
      resposta: 1,
      explicacao: "As posições são 0, 1 e 2. A posição 3 não existe, então o valor é undefined."
    },
    {
      texto: "A ideia é dar 15 de desconto para compras acima de 100. Qual o valor de desconto no final e qual o problema?",
      codigo: "let preco = 120;\nlet desconto = 0;\nif (preco > 50) {\n  desconto = 5;\n} else if (preco > 100) {\n  desconto = 15;\n}",
      opcoes: [
        "15, o código está certo",
        "0, porque nenhuma condição é verdadeira",
        "5, porque preco > 50 vem antes e já é verdadeiro"
      ],
      resposta: 2,
      explicacao: "O if para na primeira condição verdadeira. A condição mais restrita (preco > 100) tem que vir primeiro."
    },
    {
      texto: "Esse código deveria ir juntando os nomes, mas no fim de cada volta lista tem só um nome. Por quê?",
      codigo: "let nomes = [\"Ana\", \"Bia\", \"Caio\"];\nfor (let i = 0; i < nomes.length; i++) {\n  let lista = \"\";\n  lista = lista + nomes[i] + \" \";\n  console.log(lista);\n}",
      opcoes: [
        "Porque o índice deveria começar em 1",
        "Porque falta mais um console.log",
        "Porque lista é criada dentro do laço e volta a ser vazia em toda volta"
      ],
      resposta: 2,
      explicacao: "É o mesmo erro do acumulador: o let lista = \"\" tem que ficar antes do for."
    }
  ]
};

// Daqui pra baixo só roda no navegador (o arquivo também é lido pelo script que confere as respostas)
if (typeof document !== "undefined") {
  const area = document.getElementById("exercicios");
  const placar = document.getElementById("placar");
  const lista = exercicios[area.dataset.parte];
  let acertos = 0;
  let respondidas = 0;

  lista.forEach((ex, i) => {
    const div = document.createElement("div");
    div.className = "exercicio";

    const titulo = document.createElement("p");
    titulo.innerHTML = "<strong>" + (i + 1) + ".</strong> ";
    titulo.appendChild(document.createTextNode(ex.texto));
    div.appendChild(titulo);

    if (ex.codigo) {
      const pre = document.createElement("pre");
      pre.innerHTML = codigoNumerado(ex.codigo);
      div.appendChild(pre);
    }

    const feedback = document.createElement("p");
    feedback.className = "feedback";

    ex.opcoes.forEach((opcao, j) => {
      const botao = document.createElement("button");
      botao.className = "opcao";
      botao.textContent = opcao;
      botao.addEventListener("click", () => {
        const botoes = div.querySelectorAll(".opcao");
        botoes.forEach(b => b.disabled = true);
        respondidas++;

        if (j === ex.resposta) {
          acertos++;
          botao.classList.add("certo");
          feedback.textContent = "Certo! " + ex.explicacao;
        } else {
          botao.classList.add("errado");
          botoes[ex.resposta].classList.add("certo");
          feedback.textContent = "Errado. " + ex.explicacao;
        }

        if (respondidas === lista.length) {
          placar.textContent = "Você acertou " + acertos + " de " + lista.length + " exercícios.";
        }
      });
      div.appendChild(botao);
    });

    div.appendChild(feedback);
    area.appendChild(div);
  });
}
