//Apresentar os quadrados dos números inteiros de 15 a 200. 

let contadora=15
let quadrado = 0

do {
    quadrado=contadora*contadora
    console.log(quadrado)
    contadora++
} while (contadora<201)