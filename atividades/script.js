function area_circulo(raio){
    const PI = 3.14159;
    var area = PI * (raio**2);
    return area
}

function area_retangulo(base, altura){
    var area = base * altura
    return area
}

function area_triangulo(base, altura){
    var area = (base * altura) / 2
    return area
}

console.log(`Àrea de circulo: {$area_circulo(5)}`);
console.log(`Àrea de retangulo: {$area_retangulo(10,7)}`);
console.log(`Àrea de circulo: {$area_triangulo(8,5)}`);