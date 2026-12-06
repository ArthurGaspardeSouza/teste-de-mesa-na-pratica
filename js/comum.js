// Funções usadas em todas as páginas

// Evita que o texto do código seja interpretado como HTML
function escapar(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Recebe o código (texto com várias linhas) e devolve o HTML
// com cada linha numerada: 1, 2, 3...
function codigoNumerado(texto) {
  return texto
    .split("\n")
    .map((linha, i) =>
      '<span class="linha"><span class="num">' + (i + 1) + "</span>" + escapar(linha) + "</span>"
    )
    .join("");
}

// Todo <pre class="num"> da página ganha números nas linhas
document.querySelectorAll("pre.num").forEach(pre => {
  pre.innerHTML = codigoNumerado(pre.textContent.replace(/^\n/, "").replace(/\s+$/, ""));
});
