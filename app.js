let numeroSecreto = 0;
let intentos = 0;
let listaNumeroSorteado = [];
let numeroMaximo = 10;

console.log(numeroSecreto)

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);

    console.log(numeroSecreto);
    if (numeroUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${intentos === 1 ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
        //El usuario no acerto.
    } else if (numeroUsuario > numeroSecreto) {
        asignarTextoElemento('p', 'El número es menor');
    } else {
        asignarTextoElemento('p', 'El número es mayor');
    }
    intentos++;
    limpiarCaja();
    
    return;
}

function limpiarCaja() {
   document.querySelector('#valorUsuario').value = '';
 
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //limpiar la limpiarCaja
    limpiarCaja();
    //Indicar mensaje de intervalo de números
    //Generar el número aleatorio
    //Reiniciar el contador de intentos
    condicionesIniciales();
    //Deshabilitar el botón de reinicio
    document.querySelector('#reiniciar').setAttribute('disabled', true);

}
function generarNumeroSecreto() {
   let numeroGenerado = Math.floor(Math.random() * numeroMaximo)+1;
   console.log(numeroGenerado);
   console.log(listaNumeroSorteado);
   //Si ya sorteamos todos los números
   if(listaNumeroSorteado.length == numeroMaximo) {
        asignarTextoElemento('p','Ya se sortearon todos los números posibles');
    } else {
        //Sí el número generado está en la lista
        if (listaNumeroSorteado.includes(numeroGenerado)) {
            return generarNumeroSecreto();
            return numeroGenerado
        } else {
            listaNumeroSorteado.push(numeroGenerado);
            return numeroGenerado
        } 
    } 
}
condicionesIniciales();
