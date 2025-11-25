// client/src/components/Layout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom'; // Dùng Outlet để render trang con
import Header from './Header'; 
import Footer from './Footer';

function Layout() {
  return (
    <div className="main-wrapper"> 
      <Header />
      <main>
        <Outlet /> 
      </main>
      <Footer />
    </div>
  );
}
export default Layout;