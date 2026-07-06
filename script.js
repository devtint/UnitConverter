// Function to switch between different tabs
function switchTab(tabName) {
    // 1. Hide all tab panels
    var panels = document.getElementsByClassName("tab-panel");
    for (var i = 0; i < panels.length; i++) {
        panels[i].classList.remove("active");
    }

    // 2. Deactivate all tab buttons
    var buttons = document.getElementsByClassName("tab-btn");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }

    // 3. Show current panel and activate current button
    document.getElementById("panel-" + tabName).classList.add("active");
    document.getElementById("tab-" + tabName).classList.add("active");
}

// 1. Length Conversion
function convertLength() {
    var valInput = document.getElementById("length-val").value;
    if (valInput === "") {
        document.getElementById("length-result").innerHTML = "Please enter a value.";
        return;
    }
    
    var val = parseFloat(valInput);
    var fromUnit = document.getElementById("length-from").value;
    var toUnit = document.getElementById("length-to").value;

    // Conversion factors to meters (m)
    var factors = {
        m: 1.0,
        cm: 0.01,
        in: 0.0254,
        ft: 0.3048,
        yd: 0.9144,
        km: 1000.0,
        mi: 1609.344
    };

    var valInMeters = val * factors[fromUnit];
    var result = valInMeters / factors[toUnit];

    // Format output unit label
    document.getElementById("length-result").innerHTML = "Equal to " + result.toFixed(4) + " " + toUnit;
}

// 2. Height Conversion
function convertHeight() {
    var valInput = document.getElementById("height-val").value;
    if (valInput === "") {
        document.getElementById("height-result").innerHTML = "Please enter a value.";
        return;
    }
    
    var val = parseFloat(valInput);
    var fromUnit = document.getElementById("height-from").value;
    var toUnit = document.getElementById("height-to").value;

    // Conversion factors to meters (m)
    var factors = {
        cm: 0.01,
        m: 1.0,
        ft: 0.3048,
        in: 0.0254
    };

    var valInMeters = val * factors[fromUnit];
    var result = valInMeters / factors[toUnit];

    document.getElementById("height-result").innerHTML = "Equal to " + result.toFixed(4) + " " + toUnit;
}

// 3. Temperature Conversion
function convertTemp() {
    var valInput = document.getElementById("temp-val").value;
    if (valInput === "") {
        document.getElementById("temp-result").innerHTML = "Please enter a value.";
        return;
    }
    
    var temp = parseFloat(valInput);
    var fromUnit = document.getElementById("temp-from").value;
    var toUnit = document.getElementById("temp-to").value;

    // Convert to Celsius first
    var tempInC;
    if (fromUnit === "C") {
        tempInC = temp;
    } else if (fromUnit === "F") {
        tempInC = (temp - 32) * 5 / 9;
    } else if (fromUnit === "K") {
        tempInC = temp - 273.15;
    }

    // Convert from Celsius to target unit
    var result;
    if (toUnit === "C") {
        result = tempInC;
    } else if (toUnit === "F") {
        result = (tempInC * 9 / 5) + 32;
    } else if (toUnit === "K") {
        result = tempInC + 273.15;
    }

    var unitLabel = toUnit === "C" ? "°C" : (toUnit === "F" ? "°F" : "K");
    document.getElementById("temp-result").innerHTML = "Equal to " + result.toFixed(2) + " " + unitLabel;
}

// 4. Area Conversion
function convertArea() {
    var valInput = document.getElementById("area-val").value;
    if (valInput === "") {
        document.getElementById("area-result").innerHTML = "Please enter a value.";
        return;
    }
    
    var val = parseFloat(valInput);
    var fromUnit = document.getElementById("area-from").value;
    var toUnit = document.getElementById("area-to").value;

    // Conversion factors to square meters (m²)
    var factors = {
        m2: 1.0,
        ft2: 0.09290304,
        ac: 4046.8564224,
        ha: 10000.0,
        km2: 1000000.0,
        mi2: 2589988.110336
    };

    var valInSqMeters = val * factors[fromUnit];
    var result = valInSqMeters / factors[toUnit];

    var formattedToUnit = toUnit === "m2" ? "m²" : (toUnit === "ft2" ? "ft²" : (toUnit === "km2" ? "km²" : (toUnit === "mi2" ? "mi²" : toUnit)));
    document.getElementById("area-result").innerHTML = "Equal to " + result.toFixed(4) + " " + formattedToUnit;
}
