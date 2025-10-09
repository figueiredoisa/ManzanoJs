let a = Number(prompt("Digite o primeiro valor:"));
let b = Number(prompt("Digite o segundo valor:"));
let c = Number(prompt("Digite o terceiro valor:"));

let ordem;

if (a < b && a < c) {
  if (b < c) {
    ordem = [a, b, c];
  } else {
    ordem = [a, c, b];
  }
} else if (b < a && b < c) {
  if (a < c) {
    ordem = [b, a, c];
  } else {
    ordem = [b, c, a];
  }
} else {
  if (a < b) {
    ordem = [c, a, b];
  } else {
    ordem = [c, b, a];
  }
}

alert("Em ordem: " + ordem.join(" "));
