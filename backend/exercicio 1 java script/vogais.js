import input from "../java script/input.js"

function contar_vogais(palavra) {
    const vogais = "A a À à Á á Â â Ã ã Ä ä Å å Æ æ E e È è É é Ê ê Ë ë I i Ì ì Í í Î î Ï ï O o Ò ò Ó ó Ô ô Õ õ Ö ö Ø ø Œ œ U u Ù ù Ú ú Û û Ü ü";

    var contador = 0;
    var vogais_encontradas = []

    for (var letra of palavra) {
        if (vogais.includes(letra)){
            vogais_encontradas.push(letra);
            contador += 1;
        }
    }
    return [contador, vogais_encontradas.join('')];
}

var palavra = await input("Digite uma palavra: ");
console.log(contar_vogais(palavra));