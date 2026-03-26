import { useState, ChangeEvent, FormEvent } from 'react';

const FormWithEvents = () => {
  const [text, setText] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('🎯 event.target:', e.target);
    console.log('🎯 event.currentTarget:', e.currentTarget);
    console.log('📄 Отправленный текст:', text);
  };

  return (
    <div style={{ border: '1px solid green', padding: '20px' }}>
      <h2>Форма с синтетическими событиями</h2>
      
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={handleChange}
          placeholder="Введите текст..."
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <button type="submit">Отправить</button>
      </form>

      <div style={{ marginTop: '15px', padding: '10px', background: '#f0f0f0' }}>
        <strong>Вы ввели:</strong> {text || '(пусто)'}
      </div>
    </div>
  );
};

export default FormWithEvents;