let a = Number(prompt("Digite o primeiro valor:"));
let b = Number(prompt("Digite o segundo valor:"));

let t;
if (a > b) {
  t = a - b;
} else {
  t = b - a;
}

alert("Total: " + t);
