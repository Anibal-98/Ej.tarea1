let prompt = require('prompt-sync')();

let okNums = true;


let a = prompt('Ingrese el valor de A: ');
// typeof a === 'string'
let A = Number(a);
//typeof a === 'number'


// si a= 'asdf' => Number(a) => NaN (Not a Number)

if (a === NaN){
    //declaracion de cadena con backtip ` que permite interpolacion de variables ${a}
    console.log('El valor ingresado no es un numero valido');
    okNums = false;
}
a = Number(a);

let b = prompt('Ingrese el valor de B: ');
if (b === NaN){
    //declaracion de cadena con backtip ` que permite interpolacion de variables ${b}
    // Backtip es el caracter ` que se encuentra a la izquierda del 1 en el teclado. En JS te permite declarar una cadena. 
    console.log('El valor ingresado no es un numero valido');
    okNums = false;
}
b = Number(b);

if (okNums){
    let suma = a + b;
    let resta = a - b;
    let prod = a * b;
    console.log(`suma = ${suma}, resta = ${resta}, producto = ${prod}`);
}

