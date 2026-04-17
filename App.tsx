// App.tsx

import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import Login from "./pages/Login";
import { Journal } from './pages/Journal';
import { ToolPage } from './pages/ToolPage';
import MyTrips from "./pages/MyTrips";
import { TripDetails } from './pages/TripDetails';
import { FAQ } from './pages/FAQ';
import { Security } from './pages/Security';
import { Notifications } from './pages/Notifications';
import { AdminDashboard } from './pages/AdminDashboard';
import { DynamicPage } from './pages/DynamicPage';
import { About } from './pages/About';
import { Terms } from './pages/Terms';
import { Disclaimer } from './pages/Disclaimer';
import { Blogs } from './pages/Blogs';
import { BlogPost } from './pages/BlogPost';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { CMSProvider, useCMS } from './contexts/CMSContext';
import { Footer } from './components/Footer';

// Inner App Component to use CMS Context
const AppRoutes = () => {
  const { publishedRoutes } = useCMS();
  const location = useLocation();

  // Determine if Header/Footer should be shown based on current route
  // Normalize path: remove trailing slash unless it's root
  const currentPath = location.pathname.endsWith('/') && location.pathname !== '/' 
    ? location.pathname.slice(0, -1) 
    : location.pathname;

  const currentPage = publishedRoutes.find(p => p.slug === currentPath);
  
  // Default to showing them if not a specific CMS page, unless it's a known "app" route that might hide them
  // For now, we assume hardcoded routes always show header/footer unless specified otherwise
  const showHeader = currentPage ? currentPage.includeHeader !== false : true;
  const showFooter = currentPage ? currentPage.includeFooter !== false : true;

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-200 transition-colors duration-300">
      {showHeader && <Header />}
      <main className="flex-grow">
        <Routes>
          {/* Core Application Routes (Hardcoded) */}
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminDashboard />} />
          
          {/* User App Routes */}
          <Route path="/my-trips" element={<MyTrips />} />
          <Route path="/trips/:id" element={<TripDetails />} />
          <Route path="/tools/journal" element={<Journal />} />
          <Route path="/tools/:type" element={<ToolPage />} />
          <Route path="/notifications" element={<Notifications />} />
          
          {/* Blog Routes */}
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          
          {/* Static Pages (Footer & Nav) */}
          <Route path="/about" element={<About />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/security" element={<Security />} />

          {/* Dynamic CMS Routes */}
          {publishedRoutes.map(page => (
            <Route 
              key={page.id} 
              path={page.slug} 
              element={<DynamicPage />} 
            />
          ))}

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {showFooter && <Footer />}
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <CMSProvider>
            <Router>
              <AppRoutes />
            </Router>
          </CMSProvider>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
