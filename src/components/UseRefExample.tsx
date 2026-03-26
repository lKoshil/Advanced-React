import { useRef } from 'react';

const UseRefExample = () => {
  // Создаём рефы
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Фокус на input
  const handleFocus = () => {
    inputRef.current?.focus();
  };

  // Прокрутка к блоку
  const handleScroll = () => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ border: '1px solid purple', padding: '20px', marginTop: '20px' }}>
      <h2>Задание 3: useRef на практике</h2>

      {/* Input с рефом */}
      <input
        ref={inputRef}
        type="text"
        placeholder="Нажмите 'Фокус'"
        style={{ padding: '8px', marginRight: '10px' }}
      />
      <button onClick={handleFocus}>🎯 Фокус</button>
      <button onClick={handleScroll} style={{ marginLeft: '10px' }}>⬇️ Прокрутить</button>

      {/* Пустое пространство для прокрутки */}
      <div style={{ height: '500px', background: 'linear-gradient(#f0f0f0, #e0e0e0)', margin: '20px 0' }}>
        <p style={{ padding: '10px' }}>📍 Прокрутите вниз...</p>
      </div>

      {/* Блок, к которому прокручиваем */}
      <div
        ref={scrollRef}
        style={{ padding: '20px', background: '#d4edda', border: '2px solid green' }}
      >
        <h3>✅ Вы здесь!</h3>
        <p>Сюда прокрутилась страница</p>
      </div>
    </div>
  );
};

export default UseRefExample;