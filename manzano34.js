let valorUm = 1;
let valorDois = 1;

let resultado = "Série de Fibonacci até o 15º termo:\n";
resultado += valorUm + " " + valorDois + " ";

for (let contador = 3; contador <= 15; contador++) {
  let proximo = valorUm + valorDois;
  resultado += proximo + " ";
  valorUm = valorDois;
  valorDois = proximo;
}

alert(resultado);
