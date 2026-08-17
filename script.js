const display = document.getElementById('display');

function appendCharacter(char) {
    if (display.innerText === '0' && char !== '.') {
        display.innerText = char;
    } else {
        display.innerText += char;
    }
}

function clearDisplay() {
    display.innerText = '0';
}

function deleteLast() {
    if (display.innerText.length > 1) {
        display.innerText = display.innerText.slice(0, -1);
    } else {
        display.innerText = '0';
    }
}

function calculate() {
    try {
        // Safe evaluation of the mathematical expression
        let result = eval(display.innerText.replace('×', '*'));
        display.innerText = result;
    } catch (error) {
        display.innerText = 'Erreur';
        setTimeout(clearDisplay, 1500);
    }
}