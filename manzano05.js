let a = Number(prompt("Valor a ser armazenado em A:"));
let b = Number(prompt("Valor a ser armazenado em B:"));

let x = a;
a = b;
b = x;

alert("Valor em A: " + a + "\nValor em B: " + b);
