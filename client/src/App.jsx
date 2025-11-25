// client/src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
// import ContactPage từ file contact.html...

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}> 
        {/* Trang chính: / */}
        <Route index element={<HomePage />} />
        {/* Thêm các trang khác: /contact, /cart, v.v. */}
      </Route>
    </Routes>
  );
}
export default App;