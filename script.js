let currentNumber = '';
let previousNumber = '';
let operation = undefined;

// pantalla de la calculadora
const currentDisplay = document.getElementById('current-operation');
const previousDisplay = document.getElementById('previous-operation');


// agregar los numeros
function appendNumber(number) {

//definir solo un punto decimal
    if (number === '.' && currentNumber.includes('.')) {
        return;
    }
//ciuado con decimales
    if (currentNumber === '0' && number !== '.') {
        currentNumber = '';
    }
    currentNumber += number;
    updateDisplay();
}


// Seleccionar operación
function chooseOperation(selectedOperation) {

    if (currentNumber === '' && previousNumber === '') {
        return;
    }

    if (currentNumber !== '' && previousNumber !== '') {
        calculate();
    }
    operation = selectedOperation;
    previousNumber = currentNumber;
    currentNumber = '';
    updateDisplay();  //refrescamos la imagen de la pantalla
}


// Realizar cálculo
function calculate() {
    const previous = parseFloat(previousNumber);
    const current = parseFloat(currentNumber);
    if (isNaN(previous) || isNaN(current)) {
        return;
    }
    let result;
    switch (operation) {
        case '+':
            result = previous + current;
            break;
        case '-':
            result = previous - current;
            break;
        case '*':
            result = previous * current;
            break;
        case '/':
            if (current === 0) {
                currentNumber = 'No se puede dividir entre 0';
                previousNumber = '';
                operation = undefined;
                updateDisplay();
                return;
            }
            result = previous / current;
            break;
        case '%':
            result = previous % current;
            break;
        default:
            return;
    }

    currentNumber = result.toString();
    previousNumber = '';
    operation = undefined;
    updateDisplay();
}
// Limpiar calculadora
function clearCalculator() {
    currentNumber = '';
    previousNumber = '';
    operation = undefined;
    updateDisplay();
}
// Eliminar último número
function deleteNumber() {
    currentNumber = currentNumber.slice(0, -1);
    updateDisplay();
}
// Actualizar pantalla
function updateDisplay() {

    currentDisplay.textContent =
        currentNumber || '0';
    if (operation && previousNumber !== '') {
        previousDisplay.textContent =
            `${previousNumber} ${getOperationSymbol(operation)}`;
    } else {
        previousDisplay.textContent = '';
    }
}
// Mostrar símbolos bonitos

function getOperationSymbol(operation) {

    switch (operation) {

        case '+':
            return '+';

        case '-':
            return '-';
        case '*':
            return 'x';

        case '/':
            return '÷';

        case '%':
            return '%';

        default:
            return '';
    }
}