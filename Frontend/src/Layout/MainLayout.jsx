import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../Component/SideBar'; 

const MainLayout = () => {
  return (
    <div className="flex">
      <Sidebar />
      
      <main className="flex-1 h-screen overflow-y-auto bg-slate-50 p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;