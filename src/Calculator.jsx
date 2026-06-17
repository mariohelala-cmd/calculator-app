import { useState } from 'react';
import './Calculator.css';

const buttons = [
  ['C', '±', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
];

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [prev, setPrev] = useState(null);
  const [op, setOp] = useState(null);
  const [resetNext, setResetNext] = useState(false);

  function inputDigit(digit) {
    if (resetNext) {
      setDisplay(digit);
      setResetNext(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  }

  function inputDot() {
    if (resetNext) {
      setDisplay('0.');
      setResetNext(false);
      return;
    }
    if (!display.includes('.')) setDisplay(display + '.');
  }

  function handleOperator(nextOp) {
    const current = parseFloat(display);
    if (prev !== null && !resetNext) {
      const result = calculate(prev, current, op);
      setDisplay(String(result));
      setPrev(result);
    } else {
      setPrev(current);
    }
    setOp(nextOp);
    setResetNext(true);
  }

  function calculate(a, b, operator) {
    switch (operator) {
      case '+': return a + b;
      case '−': return a - b;
      case '×': return a * b;
      case '÷': return b !== 0 ? a / b : 'Error';
      default: return b;
    }
  }

  function handleEquals() {
    if (op === null || resetNext) return;
    const current = parseFloat(display);
    const result = calculate(prev, current, op);
    setDisplay(String(result));
    setPrev(null);
    setOp(null);
    setResetNext(true);
  }

  function handleClear() {
    setDisplay('0');
    setPrev(null);
    setOp(null);
    setResetNext(false);
  }

  function handleSign() {
    setDisplay(String(parseFloat(display) * -1));
  }

  function handlePercent() {
    setDisplay(String(parseFloat(display) / 100));
  }

  function handleButton(label) {
    if (label === 'C') return handleClear();
    if (label === '±') return handleSign();
    if (label === '%') return handlePercent();
    if (label === '=') return handleEquals();
    if (['+', '−', '×', '÷'].includes(label)) return handleOperator(label);
    if (label === '.') return inputDot();
    inputDigit(label);
  }

  function typeOf(label) {
    if (label === '=') return 'equals';
    if (['+', '−', '×', '÷'].includes(label)) return 'operator';
    if (['C', '±', '%'].includes(label)) return 'function';
    return 'digit';
  }

  return (
    <div className="calc">
      <div className="display">{display}</div>
      <div className="buttons">
        {buttons.map((row, r) => (
          <div key={r} className="row">
            {row.map((label) => (
              <button
                key={label}
                className={`btn ${typeOf(label)} ${label === '0' ? 'wide' : ''}`}
                onClick={() => handleButton(label)}
              >
                {label}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
