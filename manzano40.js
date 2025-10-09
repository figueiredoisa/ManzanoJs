let n = parseFloat(prompt("Digite um número positivo (ou um número negativo para sair):"));

if (n < 0) {
  alert("Nenhum valor positivo foi informado.");
} else {
  let maior = n;
  let menor = n;

  while (n >= 0) {
    if (n > maior) {
      maior = n;
    }
    if (n < menor) {
      menor = n;
    }

    n = parseFloat(prompt("Digite outro número positivo (ou negativo para sair):"));
  }

  alert("Maior valor informado: " + maior);
  alert("Menor valor informado: " + menor);
}
