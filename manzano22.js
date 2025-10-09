let a = Number(prompt("Digite o primeiro valor:"));
let b = Number(prompt("Digite o segundo valor:"));
let c = Number(prompt("Digite o terceiro valor:"));
let d = Number(prompt("Digite o quarto valor:"));
let f = Number(prompt("Digite o quinto valor:"));

let maior, menor;

// Encontrar o maior valor
if (a > b && a > c && a > d && a > f) {
  maior = a;
} else if (b > a && b > c && b > d && b > f) {
  maior = b;
} else if (c > a && c > b && c > d && c > f) {
  maior = c;
} else if (d > a && d > b && d > c && d > f) {
  maior = d;
} else {
  maior = f;
}

// Encontrar o menor valor
if (a < b && a < c && a < d && a < f) {
  menor = a;
} else if (b < a && b < c && b < d && b < f) {
  menor = b;
} else if (c < a && c < b && c < d && c < f) {
  menor = c;
} else if (d < a && d < b && d < c && d < f) {
  menor = d;
} else {
  menor = f;
}

alert(maior + " é o maior valor e " + menor + " é o menor");
