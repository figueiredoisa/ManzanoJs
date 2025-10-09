let a = Number(prompt("Digite o valor de a:"));
let b = Number(prompt("Digite o valor de b:"));
let c = Number(prompt("Digite o valor de c:"));

if (a === 0) {
  alert("O valor de 'a' não pode ser zero para uma equação do segundo grau.");
} else {
  let delta = (b * b) - (4 * a * c);

  if (delta < 0) {
    alert("Não existem raízes reais, pois o delta é negativo.");
  } else {
    let x1 = (-b + Math.sqrt(delta)) / (2 * a);
    let x2 = (-b - Math.sqrt(delta)) / (2 * a);

    alert("O valor de Delta é: " + delta);

    if (delta === 0) {
      alert("A equação possui uma única raiz real.\n" + "x = " + x1);
    } else {
      alert("A equação possui duas raízes reais.\n" + "x1 = " + x1 + "\nx2 = " + x2);
    }
  }
}
