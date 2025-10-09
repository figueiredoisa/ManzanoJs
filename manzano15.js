let votosA = Number(prompt("Digite os votos para o candidato A:"));
let votosB = Number(prompt("Digite os votos para o candidato B:"));
let votosC = Number(prompt("Digite os votos para o candidato C:"));
let nulos = Number(prompt("Digite os votos nulos:"));
let branco = Number(prompt("Digite os votos em branco:"));

let total = votosA + votosB + votosC + nulos + branco;

let percValidos = ((votosA + votosB + votosC) * 100) / total;
let percA = (votosA * 100) / total;
let percB = (votosB * 100) / total;
let percC = (votosC * 100) / total;
let percNulos = (nulos * 100) / total;
let percBranco = (branco * 100) / total;

alert(
  "Total de eleitores: " + total + "\n" +
  "Percentual de votos válidos: " + percValidos.toFixed(2) + "%\n" +
  "Percentual de votos para A: " + percA.toFixed(2) + "%\n" +
  "Percentual de votos para B: " + percB.toFixed(2) + "%\n" +
  "Percentual de votos para C: " + percC.toFixed(2) + "%\n" +
  "Percentual de votos nulos: " + percNulos.toFixed(2) + "%\n" +
  "Percentual de votos em branco: " + percBranco.toFixed(2) + "%"
);
