let num = Number(prompt("Insira o número para fazer tabuada: "));
let resultado = "";

for (let i = 1; i <= 10; i++) {
    resultado += num + " x " + i + " = " + (num * i) + "\n";
}

alert(resultado);
