import input from "../java script/input.js"
function paridade(numero) {
    if (numero % 2 == 0) {
        console.log("O numero é par!")
    }
    else {
        console.log("O numero é impar!")
    }
}
var numero = await input("Digite um numero: ")
paridade(numero)