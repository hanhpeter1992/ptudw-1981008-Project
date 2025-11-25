// 1. IMPORT CÁC THƯ VIỆN BẮT BUỘC
import React from 'react'; // Bắt buộc cho JSX và <React.StrictMode>
import { createRoot } from 'react-dom/client'; // Dùng createRoot thay vì ReactDOM.createRoot
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';

// 2. IMPORT CSS/SCSS (Đường dẫn của bạn)
import './index.css'; 
import './styles/scss/main.scss';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';

// 3. KHỞI TẠO ỨNG DỤNG BẰNG createRoot
// Dùng đối tượng createRoot đã được import
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);