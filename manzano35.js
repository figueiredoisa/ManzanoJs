let c = 10;
let resultado = "Celsius  Fahrenheit\n--------------------\n";

while (c < 110) {
  let f = ((9 * c) + 160) / 5;
  resultado += c + " °C = " + f + " °F\n";
  c += 10;
}

alert(resultado);
