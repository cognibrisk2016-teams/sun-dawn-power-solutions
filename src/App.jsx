import React, { Component } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Preloader } from './components/Preloader';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { CookieBanner } from './components/CookieBanner';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#f7faf6] dark:bg-[#060a07] text-[#0f2417] dark:text-white">
          <div className="max-w-lg p-6 rounded-2xl bg-white dark:bg-[#0d1711] border border-rose-500/30 shadow-xl space-y-3">
            <h1 className="font-bold text-xl text-rose-600 dark:text-rose-400">
              Something went wrong while rendering
            </h1>
            <p className="text-sm opacity-80">{String(this.state.error?.message || this.state.error)}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-xl text-sm font-bold bg-[#113821] dark:bg-lime-400 text-white dark:text-[#060a07] cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Preloader />
          <ScrollProgressBar />
          <div className="w-full max-w-full min-h-screen flex flex-col bg-[#dbe7f4] overflow-x-clip transition-colors duration-300">
            <Navbar />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </div>
            <Footer />
            <FloatingActions />
            <CookieBanner />
          </div>
        </BrowserRouter>
      </MotionConfig>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
