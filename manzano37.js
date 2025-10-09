let soma = 0;

for (let i = 1; i <= 10; i++) {
  let valor = Number(prompt("Digite o valor a ser somado:"));
  soma += valor;
}

let media = soma / 10;

alert("Média dos valores é: " + media);
