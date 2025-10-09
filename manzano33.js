let base = Number(prompt("Digite o valor de base:"));
let expoente = Number(prompt("Digite o valor da potência:"));

let total = 1;
let resultado = "";

for (let i = 1; i <= expoente; i++) {
  total *= base;
  resultado += base + " ^ " + i + " = " + total + "\n";
}

alert(resultado);
