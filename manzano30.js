let num = 1;
let soma = 0;

while (num <= 500) {
  if (num % 2 === 0) {
    soma = soma + num;
  }
  num = num + 1;
}

alert("A soma de todos os números pares de 1 a 500 é: " + soma);
