let salario = Number(prompt("Digite o valor atual do salário:"));
let reajuste = Number(prompt("Digite o percentual de reajuste:"));

reajuste = reajuste / 100;
let novoSalario = salario + (salario * reajuste);

alert("Salário com reajuste: R$ " + novoSalario.toFixed(2));
