document.addEventListener("DOMContentLoaded", () => {
  const botao = document.createElement("button");
  botao.textContent = "Iniciar";
  document.body.appendChild(botao);

  const resultado = document.createElement("div");
  resultado.id = "resultado";
  document.body.appendChild(resultado);

  botao.onclick = function () {
    let numero = 1;
    let saida = "";

    do {
      if (numero % 2 === 1) {
        let resultadoFatorial = 1;
        let contador = 1;

        do {
          resultadoFatorial *= contador;
          contador++;
        } while (contador <= numero);

        saida += "Fatorial de " + numero + " = " + resultadoFatorial + "<br>";
      }
      numero++;
    } while (numero <= 10);

    resultado.innerHTML = saida;
  };
});
