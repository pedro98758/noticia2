import input from "../java script/input.js"

function name(num_a, num_b) {
    var soma = num_a + num_b;
    return soma;
}

var num_a = await input("Digite o primeiro numero: ");
var num_b = await input("Digite o segundo numero:");

console.log(soma(num_a, num_b));