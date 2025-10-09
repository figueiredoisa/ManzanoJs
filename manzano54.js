document.addEventListener("DOMContentLoaded", () => {
  const botao = document.createElement("button");
  botao.textContent = "Iniciar";
  document.body.appendChild(botao);

  const resultado = document.createElement("div");
  resultado.id = "resultado";
  document.body.appendChild(resultado);

  botao.onclick = function () {
    let soma = 0;

    for (let i = 1; i <= 500; i++) {
      if (i % 2 === 0) {
        soma += i;
      }
    }

    resultado.innerHTML = "Total: " + soma;
  };
});
