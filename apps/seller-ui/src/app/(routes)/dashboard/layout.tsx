

import  SidebarBarWrapper  from '@/shared/components/sidebar/sidebar';
import React from 'react'

const Layout = ({children} : {children: React.ReactNode}) => {
  return (
    <div className='flex min-h-screen bg-black'>
        {/* Sidebar */}
        <aside className='w-[280px] min-w-[250px] max-w-[300px] border-r border-r-slate-800 text-white p-4'>
            <SidebarBarWrapper />
        </aside>
        {/* main content area*/}
        <main className='flex-1'>
          <div>{children}</div>
           </main>
        </div>
  );
};

export default Layout;
