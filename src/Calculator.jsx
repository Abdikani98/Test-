import { useState } from 'react';

/**
 * A simple calculator component that performs basic arithmetic
 * between two numbers.
 */
export default function Calculator() {
    const [a, setA] = useState('');
    const [b, setB] = useState('');
    const [op, setOp] = useState('+');
    const [result, setResult] = useState(null);

    const compute = () => {
        const numA = parseFloat(a);
        const numB = parseFloat(b);
        if (isNaN(numA) || isNaN(numB)) {
            setResult('Please enter valid numbers');
            return;
        }
        let res;
        switch (op) {
            case '+':
                res = numA + numB;
                break;
            case '-':
                res = numA - numB;
                break;
            case '*':
                res = numA * numB;
                break;
            case '/':
                res = numB !== 0 ? numA / numB : '÷ by zero';
                break;
            default:
                res = 'Unknown operation';
        }
        setResult(res);
    };

    return (
        <div className="calculator">
            <h2>Simple Calculator</h2>
            <div className="row">
                <input
                    type="number"
                    placeholder="First number"
                    value={a}
                    onChange={e => setA(e.target.value)}
                    className="calc-input"
                />
                <select value={op} onChange={e => setOp(e.target.value)} className="calc-select">
                    <option value="+">+</option>
                    <option value="-">-</option>
                    <option value="*">*</option>
                    <option value="/">/</option>
                </select>
                <input
                    type="number"
                    placeholder="Second number"
                    value={b}
                    onChange={e => setB(e.target.value)}
                    className="calc-input"
                />
                <button onClick={compute} className="calc-btn">=</button>
            </div>
            {result !== null && (
                <p className="result">Result: {result}</p>
            )}
        </div>
    );
}
