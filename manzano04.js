    let t = Number(prompt("Quanto tempo o pagamento está em atraso? (meses)"));
let v = Number(prompt("Qual o valor a ser pago?"));
let tx = Number(prompt("Qual o valor da taxa (%)?"));

let p = v + (v * tx / 100) * t;

alert("Valor a ser pago na prestação: R$ " + p.toFixed(2));
