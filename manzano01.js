let f = Number(prompt("Digite a temperatura a ser convertida (°F > °C):"));
let c = (f - 32) * (5 / 9);

alert(f + "°F é " + c.toFixed(2) + "°C");
