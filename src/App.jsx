import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Dashboard from './pages/Dashboard.jsx';
import TopicView from './pages/TopicView.jsx';
import ProgressPage from './pages/ProgressPage.jsx';
import RevisionPage from './pages/RevisionPage.jsx';
import TestPage from './pages/TestPage.jsx';
import StarredPage from './pages/StarredPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import AboutUs from './pages/AboutUs.jsx';
import ContactUs from './pages/ContactUs.jsx';
import NotFound from './pages/NotFound.jsx';

import AppShell from './components/layout/AppShell.jsx';
import ProtectedRoute from './components/common/ProtectedRoute.jsx';
import CommandPalette from './components/common/CommandPalette.jsx';
import { bootstrap } from './store/slices/authSlice.js';
import { fetchCatalog } from './store/slices/dsaSlice.js';

export default function App() {
  const location = useLocation();
  const dispatch = useDispatch();
  const { status } = useSelector((s) => s.auth);

  useEffect(() => {
    dispatch(bootstrap());
    dispatch(fetchCatalog());
  }, [dispatch]);

  if (status === 'loading') {
    return (
      <div className="grid place-items-center h-full">
        <div className="animate-pulse text-ink-400">Loading…</div>
      </div>
    );
  }

  return (
    <>
      <CommandPalette />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          >
            <Route path="/app" element={<Navigate to="/app/dashboard" replace />} />
            <Route path="/app/dashboard" element={<Dashboard />} />
            <Route path="/app/topics/:topicName" element={<TopicView />} />
            <Route path="/app/progress" element={<ProgressPage />} />
            <Route path="/app/revision" element={<RevisionPage />} />
            <Route path="/app/test" element={<TestPage />} />
            <Route path="/app/starred" element={<StarredPage />} />
            <Route path="/app/profile" element={<ProfilePage />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}
