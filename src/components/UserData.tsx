import React from 'react';

interface UserDataProps {
  name: string;
  email: string;
}

const UserData = ({ name, email }: UserDataProps) => {
  return (
    <div style={{ padding: '20px', background: '#e3f2fd', borderRadius: '8px' }}>
      <h3>👤 Данные пользователя</h3>
      <p><strong>Имя:</strong> {name}</p>
      <p><strong>Email:</strong> {email}</p>
    </div>
  );
};

export default UserData;