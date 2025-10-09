document.addEventListener("DOMContentLoaded", () => {
  const botao = document.createElement("button");
  botao.textContent = "Iniciar";
  document.body.appendChild(botao);

  const resultado = document.createElement("div");
  resultado.id = "resultado";
  document.body.appendChild(resultado);

  botao.onclick = function () {
    let areaTotal = 0;
    let resposta = "";
    let saida = "";

    do {
      let nomeComodo = prompt("Digite o nome do cômodo:");
      let largura = parseFloat(prompt("Digite a largura do " + nomeComodo + " (em metros):"));
      let comprimento = parseFloat(prompt("Digite o comprimento do " + nomeComodo + " (em metros):"));

      let area = largura * comprimento;
      saida += "A área do " + nomeComodo + " é: " + area + " m²<br>";

      areaTotal += area;

      resposta = prompt("Deseja continuar calculando novos cômodos? (SIM/NAO):");
      resposta = resposta.toUpperCase();
    } while (resposta !== "NAO");

    saida += "<br>A área total da residência é: " + areaTotal + " m²";
    resultado.innerHTML = saida;
  };
});
