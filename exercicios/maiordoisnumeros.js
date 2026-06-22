import input from "../java script/input.js"

var num_a = Number (await input("Digite o primeiro numero:"));
var num_b = Number (await input("Digite o segundo numero:"));

if (num_a > num_b) {
    console.log(`${num_a} e maior`);
}

else if (num_b > num_a) {
    console.log(`${num_b} e maior`);
}

else {
    console.log(`${num_a} e ${num_b} sao iguais.`);
}