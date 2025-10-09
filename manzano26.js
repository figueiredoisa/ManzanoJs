let areaT = 0;
let r = "SIM";

while (r.toUpperCase() !== "NAO") {
  let nome = prompt("Digite o nome do cômodo: ");
  let largura = parseFloat(prompt("Digite a largura (em metros): "));
  let comprimento = parseFloat(prompt("Digite o comprimento (em metros): "));

  let areaC = largura * comprimento;
  alert("Área do " + nome + ": " + areaC + " m²");

  areaT += areaC;

  r = prompt("Deseja continuar calculando novos cômodos? (SIM/NAO)");
}

alert("Área total da residência: " + areaT + " m²");
