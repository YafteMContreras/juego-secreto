let numIntentos;
let numMaxIntentos = 3;
let numSecreto;
let listaNumerosSorteados = [];



function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', 'Selecciona un numero entre el 1 y el 10');
    numSecreto = generarNumeroSecreto(10);
    numIntentos = 1;
    limpiarCaja();
}

function asignarTextoElemento(elemento, texto){
    document.querySelector(elemento).innerHTML = texto;
}

function generarNumeroSecreto(max){
    let numGenerado = Math.floor(Math.random()*10)+1;
    console.log(numGenerado);
    if (listaNumerosSorteados.length == max){
        listaNumerosSorteados = [];
    }
    

    if (listaNumerosSorteados.includes(numGenerado)){
        numGenerado = generarNumeroSecreto(max);
    }else{
        listaNumerosSorteados.push(numGenerado);
        console.log(listaNumerosSorteados);
    }
    return numGenerado;
}

function verificarIntento(){   
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    if (numeroDeUsuario == numSecreto){
        asignarTextoElemento('p', `Acertaste el número en ${numIntentos} ${numIntentos == 1 ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else {
        numIntentos ++;
        limpiarCaja();
        if(numeroDeUsuario < numSecreto){
            asignarTextoElemento('p', 'El numero secreto es mayor');
        }else{
            asignarTextoElemento('p', 'El numero secreto es menor');
        }
    }
    if (numIntentos > numMaxIntentos){
        asignarTextoElemento('p',`Lo sentimos alcanzaste el numero maximo de intentos, el numero secreto era ${numSecreto}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    
}

function iniciarJuego(){
    limpiarCaja();
    condicionesIniciales();
    document.getElementById('reiniciar').setAttribute('disabled',true);    
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';
}


condicionesIniciales();