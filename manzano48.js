document.addEventListener("DOMContentLoaded", () => {
  const botao = document.createElement("button");
  botao.textContent = "Iniciar";
  document.body.appendChild(botao);

  const resultado = document.createElement("div");
  resultado.id = "resultado";
  document.body.appendChild(resultado);

  botao.onclick = function () {
    let n = parseFloat(prompt("Digite um número positivo (ou um número negativo para sair):"));
    let saida = "";

    if (n < 0) {
      saida = "Nenhum valor positivo foi informado.";
    } else {
      let maior = n;
      let menor = n;

      do {
        n = parseFloat(prompt("Digite outro número positivo (ou negativo para sair):"));
        if (n >= 0) {
          if (n > maior) maior = n;
          if (n < menor) menor = n;
        }
      } while (n >= 0);

      saida = "Maior valor informado: " + maior + "<br>Menor valor informado: " + menor;
    }

    resultado.innerHTML = saida;
  };
});
