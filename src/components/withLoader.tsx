import { ComponentType } from 'react';

// Интерфейс для HOC
interface WithLoaderProps {
  isLoading: boolean;
}

// HOC withLoader
const withLoader = <P extends object>(
  WrappedComponent: ComponentType<P>
) => {
  return function WithLoaderComponent(props: P & WithLoaderProps) {
    const { isLoading, ...restProps } = props;

    if (isLoading) {
      return <div style={loaderStyle}>⏳ Загрузка...</div>;
    }

    return <WrappedComponent {...(restProps as P)} />;
  };
};

// Стили для загрузчика
const loaderStyle: React.CSSProperties = {
  padding: '20px',
  textAlign: 'center',
  background: '#f0f0f0',
  borderRadius: '8px',
  fontSize: '18px',
  color: '#666',
};

export default withLoader;