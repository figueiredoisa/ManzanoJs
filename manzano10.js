let reais = Number(prompt("Quantos reais deseja converter: R$"));
let cota = Number(prompt("Qual a cotação atual do dólar: $"));

let dol = reais / cota;

alert("Com R$" + reais.toFixed(2) + " consegue converter em $" + dol.toFixed(2));
