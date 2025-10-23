    //Ejercicio 1 – Números primos
// Crea un programa que: muestre todos los números primos entre 1 y 50. Utiliza ciclos y
// condicionales para verificar qué números cumplen la condición de ser primos.
//  for (let numero=2; numero<=50; numero++){ 
//     primo = true;
// for(let i=2; i<numero; i++){
//     if(numero % i === 0){
//         primo=false;
    
        
//     }
// }
// if(primo){
//     console.log(numero);
    
// }
//  }

// ##########################################################################################################################################3
/*Ejercicio 2 – Tabla de multiplicar personalizada
Crea un programa que: dado un número ingresado por el usuario, muestre su tabla de
multiplicar hasta el 12. El ciclo debe permitir repetir el proceso si el usuario desea
consultar otra tabla.*/
// let numero, contador, resultado, repetir;

// do {
    
//     numero=parseInt(prompt(`ingrese un numero: `));
// if(!isNaN(numero)){
//     for (let i=1; i<=9; i++){
//     resultado= numero*i;
// if(resultado % 2===0){
// console.log(`par ${numero} * ${i} = ${resultado}`);
// }
// else if(resultado % 2!=0){
//     console.log(`impar ${numero} * ${i} = ${resultado}`);
// }

// }
// }else{console.log(`no es un numero`)};
// preguntar=prompt("Quieres mirar otra tabla:  si o no")
// } while (preguntar=="si");
// #######################################################################################################################
/*Ejercicio 3 – Cajero automático
Crea un programa que: simule un cajero automático. El usuario inicia con un saldo
definido en una variable constante. Podrá retirar dinero varias veces mientras tenga
fondos suficientes. Si intenta retirar más de lo que tiene, debe aparecer un mensaje de
error y no permitir la transacción.*/


const SALDO=1000;
let saldo=SALDO, opcion, retiro;

do {
    opcion=parseInt(prompt(`Cajero atomatico
        1. Consultar saldo.
        2. Retirar.
        3. Salir.
        Elige una opccion: `));
        switch (opcion) {
            case 1:
                alert(`Saldo actual
                    ${saldo}`);
                break;
            case 2:
                retiro=parseFloat(prompt(`ingrese el monto`))
                if (isNaN(retiro)||retiro<=0) {
                    alert(`cantidad invalida`);
                } else if(retiro>saldo){
                    alert(`fondos isuficientes`);
                }else{
                    saldo -=retiro;
                    console.log(`retiro exitoso:
                        su saldo actual: ${saldo}`);
                }
                break
                case 3:
                    alert(`transaccion finalizada`);
                    break
        
            default:
                break;
        }
    
} while ((opcion==1)||(opcion==2)||(saldo==0));


