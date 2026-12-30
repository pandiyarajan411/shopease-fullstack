import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [apiStatus, setApiStatus] = useState('Checking...');

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then((response) => response.json())
      .then((data) => {
         if (data.ok === true) {
  setApiStatus('API Connected');
}
      })
      .catch(() => {
        setApiStatus('API Disconnected');
      });
  }, []);

  return (
    <div className="app">
      <h1>Welcome to ShopEase!</h1>

      <p>Your E-Commerce Application</p>

      <div className="api-status">
        <span className="status-dot"></span>
        {apiStatus}
      </div>
    </div>
  );
}

export default App;