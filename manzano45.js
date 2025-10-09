document.addEventListener("DOMContentLoaded", () => {
  const botao = document.createElement("button");
  botao.textContent = "Iniciar";
  document.body.appendChild(botao);

  const resultado = document.createElement("div");
  resultado.id = "resultado";
  document.body.appendChild(resultado);

  botao.onclick = function () {
    let soma = 0;
    let i = 1;
    let saida = "";

    do {
      let n = parseInt(prompt("Digite o " + i + "º número inteiro:"));
      if (isNaN(n)) n = 0;

      let fatorial = 1;
      let j = 1;

      while (j <= n) {
        fatorial *= j;
        j++;
      }

      saida += "Fatorial de " + n + " = " + fatorial + "<br>";
      soma += fatorial;
      i++;
    } while (i <= 15);

    saida += "<br>O somatório dos fatoriais dos 15 números é: " + soma;
    resultado.innerHTML = saida;
  };
});
