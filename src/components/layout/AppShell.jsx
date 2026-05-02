import { Outlet } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import clsx from 'clsx';

import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';
import { fetchProgress } from '../../store/slices/progressSlice.js';

export default function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const sidebarOpen = useSelector((s) => s.ui.sidebarOpen);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProgress());
  }, [dispatch]);

  return (
    <div className="min-h-screen grid-bg">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div
        className={clsx(
          'transition-[padding] duration-300 ease-out',
          sidebarOpen ? 'lg:pl-64' : 'lg:pl-0'
        )}
      >
        <Topbar onMenu={() => setMobileOpen(true)} />
        <main className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
