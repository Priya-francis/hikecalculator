import React, { useState } from 'react';
import '../App.css';

function HikeCalculator() {
  const [currentSalary, setCurrentSalary] = useState('');
  const [hikePercent, setHikePercent] = useState('');
  const [currency, setCurrency] = useState('₹');
  const [newSalary, setNewSalary] = useState(null);
  const [history, setHistory] = useState([]);

  const calculateHike = () => {
    if (!currentSalary || !hikePercent) return;
    const newSal = (+currentSalary + (+currentSalary * +hikePercent) / 100).toFixed(2);
    setNewSalary(newSal);
    setHistory([
      ...history,
      {
        current: currentSalary,
        percent: hikePercent,
        result: newSal,
        currency,
      },
    ]);
  };

  const resetFields = () => {
    setCurrentSalary('');
    setHikePercent('');
    setNewSalary(null);
    setCurrency('₹');
    setHistory([]);
  };

  return (
    <div className='hike-container'>
      <h2>💼 Salary Hike Calculator</h2>
      <div className='form'>
        <div className='input-group'>
          <label>Current Salary:</label>
          <input
            type='number'
            value={currentSalary}
            onChange={(e) => setCurrentSalary(e.target.value)}
            placeholder='Enter current salary'
          />
        </div>

        <div className='input-group'>
          <label>Hike Percentage:</label>
          <input
            type='number'
            value={hikePercent}
            onChange={(e) => setHikePercent(e.target.value)}
            placeholder='Enter hike %'
          />
        </div>

        <div className='input-group'>
          <label>Currency:</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
            <option value='₹'>₹ (INR)</option>
            <option value='$'>$ (USD)</option>
            <option value='€'>€ (EUR)</option>
          </select>
        </div>

        <div className='button-group'>
          <button onClick={calculateHike}>Calculate</button>
          <button onClick={resetFields} className='reset-btn'>Reset</button>
        </div>

        {newSalary && (
          <div className='result'>
            New Salary: <strong>{currency} {newSalary}</strong>
          </div>
        )}
      </div>

      {history.length > 0 && (
        <div className='history'>
          <h3>📝 Calculation History</h3>
          <ul>
            {history.map((item, index) => (
              <li key={index}>
                {item.currency}{item.current} + {item.percent}% = <strong>{item.currency}{item.result}</strong>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default HikeCalculator;