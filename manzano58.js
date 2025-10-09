document.addEventListener("DOMContentLoaded", () => {
  const botao = document.createElement("button");
  botao.textContent = "Iniciar";
  document.body.appendChild(botao);

  const resultadoDiv = document.createElement("div");
  resultadoDiv.id = "resultado";
  document.body.appendChild(resultadoDiv);

  botao.onclick = function () {
    let base = parseFloat(prompt("Digite a base:"));
    let expoenteMax = parseInt(prompt("Digite o expoente máximo:"));
    let saida = "";
    let resultado = 1;

    for (let expoente = 0; expoente <= expoenteMax; expoente++) {
      if (expoente === 0) {
        resultado = 1;
      } else {
        resultado *= base;
      }

      saida += base + " elevado a " + expoente + " = " + resultado + "<br>";
    }

    resultadoDiv.innerHTML = saida;
  };
});
