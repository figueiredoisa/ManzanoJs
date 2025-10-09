let soma = 0;
let q = 0;

for (let n = 50; n <= 70; n++) {
  if (n % 2 === 0) {
    soma += n;
    q++;
  }
}

let media = soma / q;

alert("Soma dos pares de 50 a 70: " + soma);
alert("Média dos pares de 50 a 70: " + media);
