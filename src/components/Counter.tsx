import React, { useState } from 'react';

// Дочерний компонент с React.memo
const ChildComponent = React.memo(() => {
  console.log('👶 Рендер дочернего компонента');
  return <div>Я дочерний компонент</div>;
});

// Основной компонент счётчика
const Counter = () => {
  console.log('👨‍💻 Рендер родителя (Counter)');
  const [count, setCount] = useState(0);
  
  return (
    <div style={{ border: '1px solid red', padding: '20px' }}>
      <h1>Счётчик: {count}</h1>
      <button onClick={() => setCount(count + 1)}>++</button>
      <ChildComponent />
    </div>
  );
};

export default Counter;