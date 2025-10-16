// Lee desde entrada dos variables numéricas A y B. 
// Con ellas se pide realizar un algoritmo que intercambie los valores de ambas variables 
// y muestre cuánto valen al final las dos variables./

let prompt = require('prompt-sync')();
let a = prompt('Ingrese el valor de A: ');
// typeof a === 'string'
let A = Number(a);
//typeof a === 'number'
let b = prompt('Ingrese el valor de B: ');
b = Number(b);
// Patron de intercambio de variables
let aux = a;
a = b;
b = aux;

console.log(`El nuevo valor de a =  ${a} y b = ${b}` );
