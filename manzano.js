let celsius = Number(prompt("Digite a temperatura a ser convertida (°C > °F):"));
let fahrenheit = ((9 * celsius) + 160) / 5;

alert(celsius + "°C é " + fahrenheit.toFixed(2) + "°F");
