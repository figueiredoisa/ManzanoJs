let t = Number(prompt("Quanto tempo durou a viagem? (horas)"));
let v = Number(prompt("Qual a velocidade média durante a viagem?"));

let d = t * v;
let l = d / 12;

alert(
  "A viagem seguiu numa média de " + v + " km/h. " +
  "Durando " + t + " horas. " +
  "Percorrendo uma distância de " + d + " quilômetros. " +
  "Utilizando " + l.toFixed(2) + " litros de gasolina."
);
