// Add JS here
const display = document.getElementById('display');

// Appends numbers or operators to the display
function appendToDisplay(input) {
    display.value += input;
}

// Clears the display
function clearDisplay() {
    display.value = "";
}

// Deletes the last character entered
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Performs the calculation
function calculate() {
    try {
        // eval takes the string and treats it as math code
        // We use a simple check to ensure display isn't empty
        if (display.value !== "") {
            display.value = eval(display.value);
        }
    } catch (error) {
        display.value = "Error";
        // Reset after 1.5 seconds if there's an error
        setTimeout(clearDisplay, 1500);
    }
}

// Add Physical Keyboard Support
document.addEventListener('keydown', (event) => {
    const key = event.key;

    // Numbers 0-9
    if (/[0-9]/.test(key)) {
        appendToDisplay(key);
    }
    // Operators
    if (['+', '-', '*', '/'].test(key)) {
        appendToDisplay(key);
    }
    // Enter key for Equals
    if (key === 'Enter' || key === '=') {
        calculate();
    }
    // Backspace for DEL
    if (key === 'Backspace') {
        deleteLast();
    }
    // Escape for AC (All Clear)
    if (key === 'Escape') {
        clearDisplay();
    }
    // Decimal point
    if (key === '.') {
        appendToDisplay('.');
    }
});