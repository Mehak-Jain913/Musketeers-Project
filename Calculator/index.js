let resultField = document.getElementById('result');

function appendValue(value) {
    resultField.value = resultField.value + value;
}

function clearResult() {
    resultField.value = '';
}

function calculate() {
    let expression = resultField.value;

    let result = eval(expression);

    resultField.value = result;
}

