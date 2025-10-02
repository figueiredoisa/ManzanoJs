//Elaborar um programa que apresente no final o somatório dos valores pares existentes na faixa de até 500
let contadora=0
let soma=0

do {
    if (contadora%2==0){
        soma=contadora+soma
    }
    contadora++
} while (contadora<501)
    console.log("soma dos numeros pares", soma)