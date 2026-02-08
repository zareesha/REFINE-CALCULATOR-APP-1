<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculator</title>
    <link rel="stylesheet" href="style.css"> <!-- Link CSS -->
</head>
<body>
    <h2>Calculator</h2>

    <label>First number</label>
    <input type="number" id="num1"><br><br>

    <label>Second number</label>
    <input type="number" id="num2"><br><br>

    <button id="addBtn">Add</button>
    <button id="subBtn">Subtract</button>
    <button id="mulBtn">Multiply</button>
    <button id="divBtn">Divide</button>

    <p id="calcResult"></p>

    <script src="script.js"></script> <!-- Link JS -->
</body>
</html>
body {
    font-family: Arial, sans-serif;
    padding: 20px;
    background: #f2f2f2;
}

h2 {
    color: #1abc9c;
}

input, button {
    padding: 8px;
    margin: 5px;
}

button {
    cursor: pointer;
    border-radius: 4px;
    border: 1px solid #1abc9c;
    background-color: #1abc9c;
    color: white;
}

button:hover {
    background-color: #16a085;
}

#calcResult {
    color: blue; /* result in blue */
    font-weight: bold;
    margin-top: 10px;
}
let num1 = document.getElementById("num1");
let num2 = document.getElementById("num2");
let result = document.getElementById("calcResult");

document.getElementById("addBtn").addEventListener("click", function() {
    let sum = Number(num1.value) + Number(num2.value);
    result.innerText = "Result: " + sum;
});

document.getElementById("subBtn").addEventListener("click", function() {
    let difference = Number(num1.value) - Number(num2.value);
    result.innerText = "Result: " + difference;
});

document.getElementById("mulBtn").addEventListener("click", function() {
    let product = Number(num1.value) * Number(num2.value);
    result.innerText = "Result: " + product;
});

document.getElementById("divBtn").addEventListener("click", function() {
    if (Number(num2.value) !== 0) {
        let quotient = Number(num1.value) / Number(num2.value);
        result.innerText = "Result: " + quotient;
    } else {
        result.innerText = "Cannot divide by zero!";
    }
});