let expoente = 0;

while (expoente <= 15) {
  let num = 1;
  let i = 1;

  while (i <= expoente) {
    num = num * 3;
    i++;
  }

  console.log("3 ^ " + expoente + " = " + num);
  expoente++;
}
