function setDigito(digito) {
    let display = document.getElementById('display');
    display.value = display.value + digito;
}

function setOperador(operador) {
    let display = document.getElementById('display');

    if (operador === 'x') {
        display.value += '*';
    } else if (operador === 'xn') {
        display.value += '**';
    } else if (operador === '√') {
        try {
            display.value = Math.sqrt(eval(display.value));
        } catch(error) {
            display.value = 'Error';
        }
    } else if (operador === 'Log') {
        try {
            display.value = Math.log10(eval(display.value));
        } catch(error) {
            display.value = 'Error';
        }
    } else {
        display.value += operador;
    }
}

function borrar() {
    let display = document.getElementById('display');
    display.value = '';
}

function obtenerResultado() {
    let display = document.getElementById('display');
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}