document.addEventListener("DOMContentLoaded", () => {
  const botao = document.createElement("button");
  botao.textContent = "Iniciar";
  document.body.appendChild(botao);

  const resultado = document.createElement("div");
  resultado.id = "resultado";
  document.body.appendChild(resultado);

  botao.onclick = function () {
    let saida = "";

    for (let i = 1; i <= 20; i++) {
      if (i % 2 === 1) {
        saida += i + " ";
      }
    }

    resultado.innerHTML = saida;
  };
});
