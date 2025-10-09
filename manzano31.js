let num = 0;
let resultado = "";

while (num <= 20) {
  if (num % 2 !== 0) {
    resultado += num + " ";
  }
  num++;
}

alert("Números ímpares de 0 a 20: " + resultado);
