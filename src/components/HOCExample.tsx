import { useState } from 'react';
import withLoader from './withLoader';
import UserData from './UserData';

// Оборачиваем UserData в HOC
const UserDataWithLoader = withLoader(UserData);

const HOCExample = () => {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div style={{ border: '1px solid blue', padding: '20px', marginTop: '20px' }}>
      <h2>Задание 5: HOC withLoader</h2>

      {/* Кнопки управления */}
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={() => setIsLoading(true)}
          style={{ padding: '10px 20px', marginRight: '10px', background: '#ff9800', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          🔄 Включить загрузку
        </button>
        <button 
          onClick={() => setIsLoading(false)}
          style={{ padding: '10px 20px', background: '#4caf50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          ✅ Выключить загрузку
        </button>
      </div>

      {/* Компонент с HOC */}
      <UserDataWithLoader 
        isLoading={isLoading} 
        name="Иван Иванов" 
        email="ivan@example.com" 
      />

      {/* Статус */}
      <div style={{ marginTop: '15px', padding: '10px', background: '#f5f5f5' }}>
        <strong>Статус:</strong> {isLoading ? '🟡 Загрузка' : '🟢 Готово'}
      </div>
    </div>
  );
};

export default HOCExample;