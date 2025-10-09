let n1 = Number(prompt("Digite a primeira nota:"));
let n2 = Number(prompt("Digite a segunda nota:"));
let n3 = Number(prompt("Digite a terceira nota:"));
let n4 = Number(prompt("Digite a quarta nota:"));

let m = (n1 + n2 + n3 + n4) / 4;

if (m < 7) {
  let ex = Number(prompt("Média atual: " + m.toFixed(2) + ". Digite a nota da atividade extra:"));
  m += ex;
  if (m >= 5) {
    alert("Aprovado, média: " + m.toFixed(2));
  } else {
    alert("Reprovado, média: " + m.toFixed(2));
  }
} else {
  alert("Aprovado, média: " + m.toFixed(2));
}
