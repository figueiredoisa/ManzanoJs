document.addEventListener("DOMContentLoaded", () => {
  const botao = document.createElement("button");
  botao.textContent = "Iniciar";
  document.body.appendChild(botao);

  const resultado = document.createElement("div");
  resultado.id = "resultado";
  document.body.appendChild(resultado);

  botao.onclick = function () {
    let n = parseInt(prompt("Digite o número:"));
    let saida = "Tabuada do " + n + "<br>";

    for (let i = 0; i <= 10; i++) {
      saida += n + " x " + i + " = " + (n * i) + "<br>";
    }

    resultado.innerHTML = saida;
  };
});
