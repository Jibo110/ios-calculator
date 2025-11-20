const display = document.getElementById('display');
const buttons = document.querySelectorAll('.cal-buttons');

let currentInput = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if(value === 'C') {
            currentInput = '';
            display.value = '';
        } else if(value === '=') {
            calculate();
        } else {
            currentInput += value;
            display.value = currentInput;
        }
    });
});

// Optional: keyboard support
document.addEventListener('keydown', (e) => {
    if(/[0-9.+\-*/]/.test(e.key)) {
        currentInput += e.key;
        display.value = currentInput;
    } else if(e.key === 'Enter') {
        calculate();
    } else if(e.key === 'Backspace') {
        currentInput = currentInput.slice(0, -1);
        display.value = currentInput;
    } else if(e.key.toLowerCase() === 'c') {
        currentInput = '';
        display.value = '';
    }
});

function calculate() {
    try {
        const result = eval(currentInput);
        display.value = result;
        currentInput = result.toString();
    } catch {
        display.value = 'Error';
        currentInput = '';
    }
}
