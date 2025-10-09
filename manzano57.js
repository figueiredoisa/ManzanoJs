document.addEventListener("DOMContentLoaded", () => {
  const botao = document.createElement("button");
  botao.textContent = "Iniciar";
  document.body.appendChild(botao);

  const resultadoDiv = document.createElement("div");
  resultadoDiv.id = "resultado";
  document.body.appendChild(resultadoDiv);

  botao.onclick = function () {
    let saida = "";
    let resultado = 1;

    for (let expoente = 0; expoente <= 15; expoente++) {
      if (expoente === 0) {
        resultado = 1;
      } else if (expoente === 1) {
        resultado = 3;
      } else {
        resultado *= 3;
      }

      saida += "3 ^ " + expoente + " = " + resultado + "<br>";
    }

    resultadoDiv.innerHTML = saida;
  };
});
