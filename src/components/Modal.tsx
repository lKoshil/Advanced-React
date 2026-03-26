import { ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  if (!isOpen) return null;

  // Рендерим модалку через портал в document.body
  return createPortal(
    <div 
      style={modalOverlayStyle} 
      onClick={onClose}
    >
      <div 
        style={modalContentStyle} 
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} style={closeButtonStyle}>✕ Закрыть</button>
        {children}
      </div>
    </div>,
    document.body
  );
};

// Стили
const modalOverlayStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: 'rgba(0, 0, 0, 0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
};

const modalContentStyle: React.CSSProperties = {
  background: 'white',
  padding: '30px',
  borderRadius: '8px',
  maxWidth: '400px',
  width: '90%',
  position: 'relative',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
};

const closeButtonStyle: React.CSSProperties = {
  position: 'absolute',
  top: '10px',
  right: '10px',
  background: '#ff4444',
  color: 'white',
  border: 'none',
  padding: '5px 10px',
  borderRadius: '4px',
  cursor: 'pointer',
};

export default Modal;