import { useState } from 'react';
import Modal from './Modal';

const ModalExample = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div style={{ border: '1px solid orange', padding: '20px', marginTop: '20px' }}>
      <h2>Задание 4: Модальное окно через портал</h2>

      {/* Кнопка открытия */}
      <button 
        onClick={() => setIsModalOpen(true)}
        style={{ padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
      >
        📢 Открыть модальное окно
      </button>

      {/* Модальное окно */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h3>🎉 Привет!</h3>
        <p>Это модальное окно через React Portal</p>
        <p>Нажмите на фон или кнопку, чтобы закрыть</p>
      </Modal>
    </div>
  );
};

export default ModalExample;