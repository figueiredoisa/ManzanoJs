let dol = Number(prompt("Quantos dólares deseja converter: $"));
let cota = Number(prompt("Qual a cotação atual do real: R$"));

let reais = dol * cota;

alert("Com $" + dol.toFixed(2) + " consegue converter em R$" + reais.toFixed(2));
