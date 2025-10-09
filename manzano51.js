document.addEventListener("DOMContentLoaded", () => {
  const botao = document.createElement("button");
  botao.textContent = "Iniciar";
  document.body.appendChild(botao);

  const resultado = document.createElement("div");
  resultado.id = "resultado";
  document.body.appendChild(resultado);

  botao.onclick = function () {
    let n = 15;
    let saida = "";

    while (n <= 200) {
      let q = n * n;
      saida += n + "² = " + q + "<br>";
      n++;
    }

    resultado.innerHTML = saida;
  };
});
