let soma = 0;
let i = 1;

do {
  if (i % 2 === 0) {
    soma += i;
  }
  i++;
} while (i <= 500);

console.log("O somatório dos números pares de 1 até 500 é: " + soma);
