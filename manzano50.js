document.addEventListener("DOMContentLoaded", () => {
  const botao = document.createElement("button");
  botao.textContent = "Iniciar";
  document.body.appendChild(botao);

  const resultado = document.createElement("div");
  resultado.id = "resultado";
  document.body.appendChild(resultado);

  botao.onclick = function () {
    let dividendo = parseFloat(prompt("Digite o dividendo:"));
    let divisor = parseFloat(prompt("Digite o divisor:"));
    let saida = "";

    if (divisor === 0) {
      saida = "Erro: divisão por zero não é permitida!";
    } else {
      let quociente = 0;

      do {
        dividendo -= divisor;
        quociente++;
      } while (dividendo >= divisor);

      saida = "O quociente inteiro da divisão é: " + quociente;
    }

    resultado.innerHTML = saida;
  };
});
