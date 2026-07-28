import { useState } from 'react';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import { Preloader } from './components/ui/Preloader.tsx';
import './index.css';

const Root = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.5s ease 0.1s',
          visibility: loaded ? 'visible' : 'hidden',
        }}
      >
        <App />
      </div>
    </>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
