// Teste de mesa interativo
//
// Cada programa tem:
//   codigo   -> o texto que aparece na tela (ou uma função que monta o texto com as entradas)
//   vars     -> as colunas da tabela
//   entradas -> (opcional) valores que o aluno pode trocar
//   executar -> roda o MESMO código de verdade e chama passo(...) depois de cada linha.
//               Assim os valores da tabela vêm da execução real, não foram digitados à mão.
//
// passo(linha, variaveis, explicacao, saida, pergunta)
//   saida    -> o que aparece na tela nessa linha (se tiver)
//   pergunta -> a condição testada nessa linha e a resposta (se tiver)

const programas = {

  // ---------- página inicial ----------
  demo: {
    titulo: "Exemplo rápido",
    vars: ["x", "y"],
    codigo:
`let x = 4;
let y = x * 2;
x = y + 1;
console.log(x, y);`,
    executar(passo) {
      let x = 4;
      passo(1, { x }, "x recebe 4.");
      let y = x * 2;
      passo(2, { x, y }, `Primeiro o computador faz a conta da direita: x * 2 = ${x} * 2 = ${y}. Depois guarda o resultado em y.`);
      x = y + 1;
      passo(3, { x, y }, `Calcula y + 1 = ${y} + 1 = ${x} e guarda em x. O valor antigo de x (4) é apagado.`);
      passo(4, { x, y }, "Mostra x e y na tela.", x + " " + y);
    }
  },

  // ---------- parte 1 ----------
  compra: {
    titulo: "Calculando o total de uma compra",
    vars: ["preco", "quantidade", "total"],
    codigo:
`let preco = 20;
let quantidade = 3;
let total = preco * quantidade;
preco = preco - 5;
total = total + preco;
console.log(total);`,
    executar(passo) {
      let preco = 20;
      passo(1, { preco }, "preco recebe 20.");
      let quantidade = 3;
      passo(2, { preco, quantidade }, "quantidade recebe 3.");
      let total = preco * quantidade;
      passo(3, { preco, quantidade, total }, `total = preco * quantidade = ${preco} * ${quantidade} = ${total}.`);
      preco = preco - 5;
      passo(4, { preco, quantidade, total }, `preco = ${preco + 5} - 5 = ${preco}. Repare que total continua ${total}: ele não é recalculado sozinho quando preco muda.`);
      const antes = total;
      total = total + preco;
      passo(5, { preco, quantidade, total }, `total = ${antes} + ${preco} = ${total}. Agora sim total mudou, porque esta linha mandou.`);
      passo(6, { preco, quantidade, total }, "Mostra o valor de total.", total);
    }
  },

  troca: {
    titulo: "Trocando o valor de duas variáveis",
    vars: ["a", "b", "aux"],
    codigo:
`let a = 10;
let b = 3;
let aux = a;
a = b;
b = aux;
console.log(a, b);`,
    executar(passo) {
      let a = 10;
      passo(1, { a }, "a recebe 10.");
      let b = 3;
      passo(2, { a, b }, "b recebe 3.");
      let aux = a;
      passo(3, { a, b, aux }, `aux guarda uma cópia de a (${aux}) antes de a ser apagado.`);
      a = b;
      passo(4, { a, b, aux }, `a recebe o valor de b (${a}). O 10 sumiu de a, mas está guardado em aux.`);
      b = aux;
      passo(5, { a, b, aux }, `b recebe o valor de aux (${b}). Troca feita.`);
      passo(6, { a, b, aux }, "Mostra a e b.", a + " " + b);
    }
  },

  // ---------- parte 2 ----------
  situacao: {
    titulo: "Aprovado, recuperação ou reprovado?",
    vars: ["nota", "freq", "situacao"],
    entradas: { nota: 5, freq: 80 },
    codigo: e =>
`let nota = ${e.nota};
let freq = ${e.freq};
let situacao = "";
if (nota >= 6 && freq >= 75) {
  situacao = "Aprovado";
} else if (nota >= 4) {
  situacao = "Recuperação";
} else {
  situacao = "Reprovado";
}
console.log(situacao);`,
    executar(passo, e) {
      let nota = e.nota;
      passo(1, { nota }, `nota recebe ${nota}.`);
      let freq = e.freq;
      passo(2, { nota, freq }, `freq recebe ${freq}.`);
      let situacao = "";
      passo(3, { nota, freq, situacao }, "situacao começa vazia.");

      const parte1 = nota >= 6;
      const parte2 = freq >= 75;
      const c1 = parte1 && parte2;
      let explica;
      if (c1) {
        explica = "As duas partes são verdadeiras, então entra no if.";
      } else if (!parte1) {
        explica = "A primeira parte já deu false, então o && inteiro é false (nem precisa olhar a frequência). Pula para o else if.";
      } else {
        explica = "A nota está boa, mas a frequência não. Com && as duas precisam ser verdadeiras, então dá false. Pula para o else if.";
      }
      passo(4, { nota, freq, situacao }, `Pergunta: ${nota} >= 6 && ${freq} >= 75 → ${c1}. ${explica}`, undefined,
        `${nota} >= 6 && ${freq} >= 75 → ${c1}`);

      if (c1) {
        situacao = "Aprovado";
        passo(5, { nota, freq, situacao }, "situacao recebe \"Aprovado\". As outras partes do if são puladas.");
      } else {
        const c2 = nota >= 4;
        passo(6, { nota, freq, situacao }, `Pergunta: ${nota} >= 4 → ${c2}.` + (c2 ? " Entra neste bloco." : " Também é falso, então vai para o else."), undefined,
          `${nota} >= 4 → ${c2}`);
        if (c2) {
          situacao = "Recuperação";
          passo(7, { nota, freq, situacao }, "situacao recebe \"Recuperação\". O else é pulado.");
        } else {
          situacao = "Reprovado";
          passo(9, { nota, freq, situacao }, "Nenhuma condição foi verdadeira. situacao recebe \"Reprovado\".");
        }
      }
      passo(11, { nota, freq, situacao }, "Mostra a situação.", situacao);
    }
  },

  // ---------- parte 3 ----------
  media: {
    titulo: "Média das notas com for",
    vars: ["notas", "soma", "i"],
    codigo:
`let notas = [7, 5, 9];
let soma = 0;
for (let i = 0; i < notas.length; i++) {
  soma = soma + notas[i];
}
console.log(soma / notas.length);`,
    executar(passo) {
      let notas = [7, 5, 9];
      passo(1, { notas }, "notas é um vetor com 3 valores: notas[0] = 7, notas[1] = 5 e notas[2] = 9.");
      let soma = 0;
      passo(2, { notas, soma }, "soma começa em 0. Ela é o acumulador.");
      for (let i = 0; ; i++) {
        const c = i < notas.length;
        const inicio = i === 0 ? "Começa o for: i recebe 0." : `i++ faz i virar ${i}.`;
        passo(3, { notas, soma, i }, `${inicio} Pergunta: ${i} < ${notas.length} → ${c}` + (c ? ", entra no laço." : ", o laço termina."), undefined,
          `${i} < ${notas.length} → ${c}`);
        if (!c) break;
        const antes = soma;
        soma = soma + notas[i];
        passo(4, { notas, soma, i }, `soma = ${antes} + notas[${i}] = ${antes} + ${notas[i]} = ${soma}.`);
      }
      passo(6, { notas, soma }, `O i só existia dentro do for. Calcula ${soma} / ${notas.length} e mostra.`, soma / notas.length);
    }
  },

  poupanca: {
    titulo: "Quantos meses para juntar 150 reais?",
    vars: ["saldo", "meses"],
    codigo:
`let saldo = 100;
let meses = 0;
while (saldo < 150) {
  saldo = saldo + 20;
  meses++;
}
console.log(meses + " meses");`,
    executar(passo) {
      let saldo = 100;
      passo(1, { saldo }, "saldo começa com 100.");
      let meses = 0;
      passo(2, { saldo, meses }, "meses começa em 0. Vai contar as voltas.");
      while (true) {
        const c = saldo < 150;
        passo(3, { saldo, meses }, `Pergunta: ${saldo} < 150 → ${c}` + (c ? ", faz mais uma volta." : ", sai do while."), undefined,
          `${saldo} < 150 → ${c}`);
        if (!c) break;
        saldo = saldo + 20;
        passo(4, { saldo, meses }, `saldo = ${saldo - 20} + 20 = ${saldo}.`);
        meses++;
        passo(5, { saldo, meses }, `meses++ soma 1: agora meses vale ${meses}. Volta para a linha 3.`);
      }
      passo(7, { saldo, meses }, "Mostra o resultado.", meses + " meses");
    }
  },

  // ---------- parte 4: caça ao erro ----------
  infinito: {
    titulo: "Teste de mesa do código com erro",
    vars: ["i"],
    codigo:
`let i = 1;
while (i <= 3) {
  console.log(i);
}
console.log("Fim");`,
    executar(passo) {
      let i = 1;
      passo(1, { i }, "i recebe 1.");
      // no código de verdade isso nunca acaba; aqui paramos depois de 3 voltas
      for (let volta = 1; volta <= 3; volta++) {
        passo(2, { i }, `Pergunta: ${i} <= 3 → ${i <= 3}. Entra no laço (volta ${volta}).`, undefined, `${i} <= 3 → ${i <= 3}`);
        passo(3, { i }, "Mostra i e volta para a linha 2. Nenhuma linha mudou o valor de i.", i);
      }
      passo(2, { i }, "De novo: 1 <= 3 → true. O i vai continuar 1 para sempre e o programa nunca chega na linha 5. Paramos aqui para não travar.", undefined, `${i} <= 3 → ${i <= 3}`);
    }
  },

  atribuicao: {
    titulo: "Teste de mesa do código com erro",
    vars: ["idade"],
    codigo:
`let idade = 30;
if (idade = 18) {
  console.log("Tem 18 anos");
}
console.log(idade);`,
    executar(passo) {
      let idade = 30;
      passo(1, { idade }, "idade recebe 30.");
      if (idade = 18) {
        passo(2, { idade }, "Com um = só, isso não compara: guarda 18 em idade! Como 18 não é zero, o if considera verdadeiro.", undefined, "idade = 18 → guarda 18 (conta como true)");
        passo(3, { idade }, "Entra no if mesmo a pessoa tendo 30 anos.", "Tem 18 anos");
      }
      passo(5, { idade }, "E o pior: o valor original (30) foi perdido.", idade);
    }
  },

  ordem: {
    titulo: "Teste de mesa do código com erro",
    vars: ["nota"],
    codigo:
`let nota = 9;
if (nota >= 4) {
  console.log("Recuperação");
} else if (nota >= 6) {
  console.log("Aprovado");
} else {
  console.log("Reprovado");
}`,
    executar(passo) {
      let nota = 9;
      passo(1, { nota }, "nota recebe 9.");
      const c = nota >= 4;
      passo(2, { nota }, `Pergunta: ${nota} >= 4 → ${c}. Já é verdadeiro!`, undefined, `${nota} >= 4 → ${c}`);
      if (c) {
        passo(3, { nota }, "Mostra \"Recuperação\" e pula todo o resto. O else if (nota >= 6) nunca chega a ser testado.", "Recuperação");
      }
    }
  },

  acumulador: {
    titulo: "Teste de mesa do código com erro",
    vars: ["notas", "i", "soma"],
    codigo:
`let notas = [5, 7, 9];
for (let i = 0; i < notas.length; i++) {
  let soma = 0;
  soma = soma + notas[i];
  console.log(soma);
}`,
    executar(passo) {
      let notas = [5, 7, 9];
      passo(1, { notas }, "notas recebe o vetor [5, 7, 9].");
      for (let i = 0; ; i++) {
        const c = i < notas.length;
        passo(2, { notas, i }, (i === 0 ? "i recebe 0." : `i vira ${i}.`) + ` Pergunta: ${i} < ${notas.length} → ${c}.`
          + (c ? "" : " O laço terminou: era para chegar em 21, mas cada volta mostrou só uma nota."), undefined,
          `${i} < ${notas.length} → ${c}`);
        if (!c) break;
        let soma = 0;
        passo(3, { notas, i, soma }, "soma é criada de novo valendo 0. Isso acontece em TODA volta.");
        soma = soma + notas[i];
        passo(4, { notas, i, soma }, `soma = 0 + ${notas[i]} = ${soma}. O que foi somado na volta anterior se perdeu.`);
        passo(5, { notas, i, soma }, "Mostra soma.", soma);
      }
    }
  },

  indice: {
    titulo: "Teste de mesa do código com erro",
    vars: ["notas", "soma", "i", "notas[i]"],
    codigo:
`let notas = [6, 8, 10];
let soma = 0;
for (let i = 1; i <= notas.length; i++) {
  soma = soma + notas[i];
}
console.log(soma);`,
    executar(passo) {
      let notas = [6, 8, 10];
      passo(1, { notas }, "notas tem 3 valores, nas posições 0, 1 e 2.");
      let soma = 0;
      passo(2, { notas, soma }, "soma começa em 0.");
      for (let i = 1; ; i++) {
        const c = i <= notas.length;
        passo(3, { notas, soma, i }, (i === 1 ? "i começa em 1 (já pulou a posição 0!)." : `i vira ${i}.`) + ` Pergunta: ${i} <= ${notas.length} → ${c}.`, undefined,
          `${i} <= ${notas.length} → ${c}`);
        if (!c) break;
        const antes = soma;
        soma = soma + notas[i];
        const v = { notas, soma, i };
        v["notas[i]"] = notas[i];
        passo(4, v, notas[i] === undefined
          ? `notas[3] não existe, vale undefined. ${antes} + undefined dá NaN (Not a Number) e a soma se perde.`
          : `soma = ${antes} + notas[${i}] = ${antes} + ${notas[i]} = ${soma}.`);
      }
      passo(6, { notas, soma }, "Era para mostrar 24 (6 + 8 + 10), mas mostra NaN.", soma);
    }
  },

  trocaErrada: {
    titulo: "Teste de mesa do código com erro",
    vars: ["a", "b"],
    codigo:
`let a = 10;
let b = 3;
a = b;
b = a;
console.log(a, b);`,
    executar(passo) {
      let a = 10;
      passo(1, { a }, "a recebe 10.");
      let b = 3;
      passo(2, { a, b }, "b recebe 3.");
      a = b;
      passo(3, { a, b }, "a recebe 3. O 10 foi apagado e não ficou guardado em lugar nenhum.");
      b = a;
      passo(4, { a, b }, "b recebe o valor de a, que agora é 3. As duas ficaram iguais.");
      passo(5, { a, b }, "Era para mostrar 3 10.", a + " " + b);
    }
  }
};

// ---------- mostra os valores do jeito que aparecem no código ----------
function formatar(valor) {
  if (valor === undefined) return "undefined";
  if (typeof valor === "string") return '"' + valor + '"';
  if (Array.isArray(valor)) return "[" + valor.map(formatar).join(", ") + "]";
  return String(valor);
}

// roda o programa e guarda cada passo numa lista
function gerarPassos(prog, entradas) {
  const passos = [];
  prog.executar((linha, variaveis, explicacao, saida, pergunta) => {
    const copia = {};
    for (const nome in variaveis) copia[nome] = formatar(variaveis[nome]);
    passos.push({
      linha,
      vars: copia,
      explicacao,
      saida: saida === undefined ? "" : String(saida),
      pergunta: pergunta || ""
    });
  }, entradas);
  return passos;
}

// ---------- monta cada quadro <div class="mesa" data-programa="..."> ----------
// (só no navegador: o arquivo também é lido pelo script que confere os valores)
if (typeof document !== "undefined") document.querySelectorAll(".mesa").forEach(caixa => {
  const prog = programas[caixa.dataset.programa];
  if (!prog) return;

  const entradas = prog.entradas ? { ...prog.entradas } : null;
  let passos = [];
  let atual = -1;
  // só mostra a coluna "Pergunta" se o programa tiver alguma condição
  const temPergunta = gerarPassos(prog, entradas).some(p => p.pergunta);

  let camposHTML = "";
  if (entradas) {
    camposHTML = '<p class="mesa-entradas">Troque os valores e veja o caminho mudar: ';
    for (const nome in entradas) {
      camposHTML += `<label>${nome} <input type="number" data-nome="${nome}" value="${entradas[nome]}" style="width:5em;font-size:1rem;padding:4px"></label> `;
    }
    camposHTML += "</p>";
  }

  caixa.innerHTML = `
    <p class="mesa-titulo">${prog.titulo}</p>
    ${camposHTML}
    <pre class="mesa-codigo"></pre>
    <div class="mesa-botoes">
      <button class="secundario voltar-passo">◀ Voltar</button>
      <button class="proximo">Próxima linha ▶</button>
      <button class="secundario recomecar">Recomeçar</button>
    </div>
    <div class="mesa-nota"></div>
    <div class="tabela">
      <table>
        <thead><tr><th>Linha</th>${prog.vars.map(v => "<th>" + v + "</th>").join("")}${temPergunta ? "<th>Pergunta</th>" : ""}<th>Saída</th></tr></thead>
        <tbody></tbody>
      </table>
    </div>`;

  const pre = caixa.querySelector(".mesa-codigo");
  const nota = caixa.querySelector(".mesa-nota");
  const corpo = caixa.querySelector("tbody");
  const btnProximo = caixa.querySelector(".proximo");
  const btnVoltar = caixa.querySelector(".voltar-passo");

  function preparar() {
    const texto = typeof prog.codigo === "function" ? prog.codigo(entradas) : prog.codigo;
    pre.innerHTML = codigoNumerado(texto);
    passos = gerarPassos(prog, entradas);
    atual = -1;
    desenhar();
  }

  function desenhar() {
    // destaca a linha atual no código
    pre.querySelectorAll(".linha").forEach((l, i) => {
      l.classList.toggle("atual", atual >= 0 && passos[atual].linha === i + 1);
    });

    // monta as linhas da tabela até o passo atual
    let html = "";
    let anterior = {};
    for (let p = 0; p <= atual; p++) {
      const passo = passos[p];
      html += `<tr class="${p === atual ? "ultima" : ""}"><td>${passo.linha}</td>`;
      prog.vars.forEach(v => {
        if (v in passo.vars) {
          const mudou = anterior[v] !== passo.vars[v];
          html += `<td class="${mudou ? "mudou" : "igual"}">${escapar(passo.vars[v])}</td>`;
        } else if (v in anterior) {
          html += '<td class="igual">–</td>'; // a variável deixou de existir (ex.: i depois do for)
        } else {
          html += "<td></td>";
        }
      });
      if (temPergunta) html += `<td>${escapar(passo.pergunta)}</td>`;
      html += `<td class="${passo.saida ? "mudou" : ""}">${escapar(passo.saida)}</td></tr>`;
      anterior = passo.vars;
    }
    corpo.innerHTML = html;

    if (atual < 0) {
      nota.textContent = "Clique em \"Próxima linha\" para começar. Antes de cada clique, tente adivinhar o que vai mudar.";
    } else {
      nota.textContent = passos[atual].explicacao + (atual === passos.length - 1 ? " (Fim)" : "");
    }

    btnVoltar.disabled = atual < 0;
    btnProximo.disabled = atual >= passos.length - 1;
  }

  btnProximo.addEventListener("click", () => {
    if (atual < passos.length - 1) { atual++; desenhar(); }
  });
  btnVoltar.addEventListener("click", () => {
    if (atual >= 0) { atual--; desenhar(); }
  });
  caixa.querySelector(".recomecar").addEventListener("click", () => {
    atual = -1;
    desenhar();
  });

  caixa.querySelectorAll("input[data-nome]").forEach(campo => {
    campo.addEventListener("input", () => {
      const n = Number(campo.value);
      if (campo.value === "" || Number.isNaN(n)) return;
      entradas[campo.dataset.nome] = n;
      preparar();
    });
  });

  preparar();
});
