let n = 50;
let soma = 0;
let q = 0;

while (n <= 70) {
  if (n % 2 === 0) {
    soma += n;
    q++;
  }
  n++;
}

let media = soma / q;

alert("Soma dos pares de 50 a 70: " + soma);
alert("Média dos pares de 50 a 70: " + media.toFixed(2));
