document.getElementById('convertBtn').addEventListener('click', function() {
    const inputTemp = document.getElementById('tempInput').value;
    const selectedUnit = document.getElementById('unitSelect').value;
    let result;
    if (isNaN(inputTemp) || inputTemp === "") {
        alert("Please enter a valid number for the temperature.");
        return;
    }
    if (selectedUnit === 'Celsius') {
        const fahrenheit = (inputTemp * 9/5) + 32;
        const kelvin = parseFloat(inputTemp) + 273.15;
        result = `Fahrenheit: ${fahrenheit.toFixed(2)} °F, Kelvin: ${kelvin.toFixed(2)} K`;
    } else if (selectedUnit === 'Fahrenheit') {
        const celsius = (inputTemp - 32) * 5/9;
        const kelvin = ((inputTemp - 32) * 5/9) + 273.15;
        result = `Celsius: ${celsius.toFixed(2)} °C, Kelvin: ${kelvin.toFixed(2)} K`;
    } else if (selectedUnit === 'Kelvin') {
        const celsius = inputTemp - 273.15;
        const fahrenheit = (inputTemp - 273.15) * 9/5 + 32;
        result = `Celsius: ${celsius.toFixed(2)} °C, Fahrenheit: ${fahrenheit.toFixed(2)} °F`;
    }
    document.getElementById('result').textContent = result;
});
