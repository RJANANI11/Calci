**Ex04 Simple Calculator - React Project**


**Date:14-03-2026**


**Name :**  Janani R


**Reg No :** 212224040126



**AIM**


To develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

**ALGORITHM**



STEP 1
Create a React App.

STEP 2
Open a terminal and run:

npx create-react-app simple-calculator
cd simple-calculator
npm start
STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

STEP 5
Create a new file Calculator.css in src/ and add the styling.

STEP 6
Open src/App.js and modify it.

STEP 7
Start the development server. npm start

STEP 8
Open http://localhost:3000/ in the browser.

STEP 9
Test the calculator by entering numbers and operations.

STEP 10
Fix styling issues and refine content placement.

STEP 11
Deploy the website.

STEP 12
Upload to GitHub Pages for free hosting.

**PROGRAM:**


### Calculator.jsx

```jsx
import React, { useState } from "react";
import "./Calculator.css";

function Calculator() {
  const [display, setDisplay] = useState("0");
  const [previous, setPrevious] = useState(null);
  const [operator, setOperator] = useState(null);
  const [newNumber, setNewNumber] = useState(false);

  const handleNumber = (num) => {
    if (display === "Error" || newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const handleOperator = (op) => {
    setPrevious(parseFloat(display));
    setOperator(op);
    setNewNumber(true);
  };

  const calculate = () => {
    if (previous === null || operator === null) return;

    const current = parseFloat(display);
    let result;

    switch (operator) {
      case "+":
        result = previous + current;
        break;
      case "-":
        result = previous - current;
        break;
      case "*":
        result = previous * current;
        break;
      case "/":
        result = current === 0 ? "Error" : previous / current;
        break;
      default:
        return;
    }

    setDisplay(String(result));
    setPrevious(null);
    setOperator(null);
    setNewNumber(true);
  };

  const clear = () => {
    setDisplay("0");
    setPrevious(null);
    setOperator(null);
    setNewNumber(false);
  };

  const handleDecimal = () => {
    if (newNumber || display === "Error") {
      setDisplay("0.");
      setNewNumber(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  return (
    <div className="calculator">
      <h2>Simple Calculator</h2>

      <div className="display">{display}</div>

      <div className="buttons">
        <button onClick={clear} className="clear">AC</button>
        <button onClick={() => handleOperator("/")}>÷</button>
        <button onClick={() => handleOperator("*")}>×</button>
        <button onClick={() => handleOperator("-")}>−</button>

        <button onClick={() => handleNumber("7")}>7</button>
        <button onClick={() => handleNumber("8")}>8</button>
        <button onClick={() => handleNumber("9")}>9</button>
        <button onClick={() => handleOperator("+")}>+</button>

        <button onClick={() => handleNumber("4")}>4</button>
        <button onClick={() => handleNumber("5")}>5</button>
        <button onClick={() => handleNumber("6")}>6</button>
        <button onClick={() => handleNumber("1")}>1</button>

        <button onClick={() => handleNumber("2")}>2</button>
        <button onClick={() => handleNumber("3")}>3</button>
        <button onClick={handleDecimal}>.</button>
        <button onClick={calculate} className="equal">=</button>

        <button onClick={() => handleNumber("0")} className="zero">0</button>
      </div>
    </div>
  );
}

export default Calculator;
```
**Calculator.css:**
```
### Calculator.css

```css
.calculator {
  width: 320px;
  margin: 50px auto;
  padding: 20px;
  background: #222;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

.calculator h2 {
  color: white;
  text-align: center;
  margin-bottom: 20px;
}

.display {
  background: #eee;
  color: #222;
  padding: 20px;
  font-size: 28px;
  text-align: right;
  border-radius: 8px;
  margin-bottom: 15px;
  overflow: hidden;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.buttons button {
  padding: 18px;
  font-size: 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: #f1f1f1;
}

.buttons button:hover {
  background: #ccc;
}

.buttons .clear {
  background: #ff7777;
}

.buttons .equal {
  background: #4caf50;
  color: white;
  grid-row: span 2;
}

.buttons .zero {
  grid-column: span 2;
}
```
### App.jsx

```jsx
import React from "react";
import Calculator from "./calculator";

function App() {
  return (
    <div>
      <Calculator />
    </div>
  );
}

export default App;
```
**OUTPUT**
<img width="1098" height="766" alt="Screenshot 2026-12-10 144616" src="https://github.com/user-attachments/assets/d8857987-128c-4cf3-963c-da776fedac28" />

**RESULT**
The program for developing a simple calculator in React.js is executed successfully.
