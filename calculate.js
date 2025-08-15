function celsiusToFahrenheit(C) {
            return (C * 9/5) + 32;
}

function fahrenheitToCelsius(F) {
    return (F - 32) * 5/9;
}

function celsiusToKelvin(C) {
    return C + 273.15;
}

function kelvinToCelsius(K) {
    return K - 273.15;
}

function fahrenheitToKelvin(F) {
    return celsiusToKelvin(fahrenheitToCelsius(F));
}

function kelvinToFahrenheit(K) {
    return celsiusToFahrenheit(kelvinToCelsius(K));
}

document.getElementById("convertBtn").addEventListener("click", function() {
    const temp = parseFloat(document.getElementById("temperature").value);
    const fromUnit = document.querySelector('input[name="fromUnit"]:checked').value;
    const toUnit = document.querySelector('input[name="toUnit"]:checked').value;

    if (isNaN(temp)) {
        document.getElementById("result").textContent = "Please enter a valid number.";
        return;
    }

    let result;

    if (fromUnit === toUnit) {
        result = temp; // No conversion
    } 
    else if (fromUnit === "C" && toUnit === "F") {
        result = celsiusToFahrenheit(temp);
    } 
    else if (fromUnit === "F" && toUnit === "C") {
        result = fahrenheitToCelsius(temp);
    } 
    else if (fromUnit === "C" && toUnit === "K") {
        result = celsiusToKelvin(temp);
    } 
    else if (fromUnit === "K" && toUnit === "C") {
        result = kelvinToCelsius(temp);
    } 
    else if (fromUnit === "F" && toUnit === "K") {
        result = fahrenheitToKelvin(temp);
    } 
    else if (fromUnit === "K" && toUnit === "F") {
        result = kelvinToFahrenheit(temp);
    }

    document.getElementById("result").textContent = `Result: ${result.toFixed(2)} ${toUnit}`;
});