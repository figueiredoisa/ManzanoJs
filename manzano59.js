document.addEventListener("DOMContentLoaded", () => {
  const botao = document.createElement("button");
  botao.textContent = "Iniciar";
  document.body.appendChild(botao);

  const resultadoDiv = document.createElement("div");
  resultadoDiv.id = "resultado";
  document.body.appendChild(resultadoDiv);

  botao.onclick = function () {
    let saida = "";
    let termoAnterior = 0;
    let termoAtual = 1;

    saida += "Termo 1: " + termoAnterior + "<br>";
    saida += "Termo 2: " + termoAtual + "<br>";

    for (let contador = 3; contador <= 15; contador++) {
      let proximoTermo = termoAnterior + termoAtual;
      saida += "Termo " + contador + ": " + proximoTermo + "<br>";

      termoAnterior = termoAtual;
      termoAtual = proximoTermo;
    }

    resultadoDiv.innerHTML = saida;
  };
});
