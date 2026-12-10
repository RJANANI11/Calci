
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
