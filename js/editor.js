// Área "Teste você mesmo": roda o código do aluno e mostra o que foi
// impresso com console.log na tela
document.querySelectorAll(".editor").forEach(editor => {
  const texto = editor.querySelector("textarea");
  const botao = editor.querySelector(".executar");
  const saida = editor.querySelector(".saida");

  botao.addEventListener("click", () => {
    const linhas = [];
    const logOriginal = console.log;

    // troca o console.log temporariamente para capturar a saída
    console.log = (...valores) => linhas.push(valores.join(" "));

    try {
      new Function(texto.value)();
      saida.classList.remove("erro");
      saida.textContent = linhas.length ? linhas.join("\n") : "(nada foi mostrado, use console.log)";
    } catch (e) {
      saida.classList.add("erro");
      saida.textContent = "Erro: " + e.message;
    }

    console.log = logOriginal;
  });
});
