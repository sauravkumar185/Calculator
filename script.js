function appendValue(value) {
    document.getElementById("display").value += value;
}

function calculate() {
    const display = document.getElementById("display");
    display.value = eval(display.value);
}
