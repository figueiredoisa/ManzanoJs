let graos = 1;
let soma = 0;
let casa = 1;

do {
    console.log("Casa " + casa + ": " + graos + " grãos (Total até agora: " + soma + ")");
    
    soma += graos;
    graos *= 2;
    casa += 1;
} while (casa <= 64);

console.log("Total de grãos no tabuleiro: " + soma);
