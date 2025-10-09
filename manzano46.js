document.addEventListener("DOMContentLoaded", () => {
  const botao = document.createElement("button");
  botao.textContent = "Iniciar";
  document.body.appendChild(botao);

  const resultado = document.createElement("div");
  resultado.id = "resultado";
  document.body.appendChild(resultado);

  botao.onclick = function () {
    let soma = 0;
    let i = 0;
    let n;
    let saida = "";

    do {
      n = parseFloat(prompt("Digite o valor a ser somado:"));
      if (n >= 0) {
        soma += n;
        i++;
      } else {
        alert("Valor inválido");
      }
    } while (n >= 0);

    saida = "Soma dos valores: " + soma;
    resultado.innerHTML = saida;
  };
});
