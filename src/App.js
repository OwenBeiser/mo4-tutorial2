import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState('black');

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    setCount(count - 1);
  }

  function toggleColor() {
    if (color === 'black') {
      setColor('red');
    } else {
      setColor('black');
    }
  }

  function getColor() {
    if (color === 'red') {
      return 'red';
    } else {
      return 'black';
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Owen's Counter</h1>

      <p style={{ fontSize: 48, color: getColor() }}>{count}</p>

      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={toggleColor}>Toggle Color</button>
    </div>
  );
}

export default App;