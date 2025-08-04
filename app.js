//Utilizamos el DOM

// let titulo = document.querySelector('h1');  //objeto 
// titulo.innerHTML = 'Juego del número secreto'   //agrego titulo 

// let parrafo = document.querySelector('p');
// parrafo.innerHTML = 'Indica un número del 1 al 10'

// let numeroSecreto = generarNumeroSecreto();
let numeroSecreto = 0;
// let intentos = 1;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;




function asignarTextoElemento(elemento, texto){
    let titulo = document.querySelector(elemento);
    titulo.innerHTML = texto;
    return;    //no retorna nada, lo agregamos como buena practica
}

function verificarIntento(){        //una funcion es un encapsulamiento de una accion que queremos que se realice
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    // console.log(typeof(numeroDeUsuario));
    // console.log(numeroSecreto);
    // console.log(typeof(numeroSecreto));
    // console.log(numeroDeUsuario);
    // console.log(numeroDeUsuario === numeroSecreto);
    
    console.log(intentos);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el numero ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //El usuario no acerto
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p', 'El numero secreto es menor');
        } else {
            asignarTextoElemento('p', 'El numero secreto es mayor');
        }
        intentos++;
        limpiarCaja();
        
    }
    return;
}

function limpiarCaja(){
    // let valorCaja = document.querySelector('#valorUsuario');
    // valorCaja.value = '';      //con '' le decimos que limpie la caja. 
    document.querySelector('#valorUsuario').value ='';
}


//con condicion de salida para evitar el bucle infinito
function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //si ya sorteamos todos los numeros
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles');

    } else {
        // si el numero generado esta en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }   
}



function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del número secreto!');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`)
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}



function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    //indicar mensaje de intervalos de numeros
    condicionesIniciales();
    //generar el numero aleatorio
    // numeroSecreto = generarNumeroSecreto();   //sin el let
    //inicializar el numero de intentos
    // intentos = 1;
    //desabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
    
}


// asignarTextoElemento('h1', 'Juego del número secreto!');
// asignarTextoElemento('p', 'Indica un número del 1 al 10')

condicionesIniciales()