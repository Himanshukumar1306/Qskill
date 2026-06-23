import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Shared Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import ToastContainer from './components/Toast';
import CompareDrawer from './components/CompareDrawer';

// Lazy Loaded Pages for performance optimization
const Home = lazy(() => import('./pages/Home'));
const Courses = lazy(() => import('./pages/Courses'));
const CourseDetails = lazy(() => import('./pages/CourseDetails'));
const About = lazy(() => import('./pages/About'));
const SuccessStories = lazy(() => import('./pages/SuccessStories'));
const Blog = lazy(() => import('./pages/Blog'));
const Contact = lazy(() => import('./pages/Contact'));
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));

// Fallback spinner during code-splitting chunks download
const PageLoader = () => (
  <div className="min-h-[70vh] flex items-center justify-center bg-white dark:bg-[#0B0F19] transition-colors">
    <div className="relative w-12 h-12">
      <div className="w-12 h-12 rounded-full border-4 border-orange-500/20 border-t-orange-500 animate-spin" />
    </div>
  </div>
);

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        {/* Helper to reset scroll position on transition */}
        <ScrollToTop />
        
        {/* Sleek top scroll bar indicator */}
        <ScrollProgress />
        
        {/* Floating elements & Notifications */}
        <ToastContainer />
        <CompareDrawer />
        <BackToTop />

        <div className="flex flex-col min-h-screen">
          {/* Header Navigation */}
          <Navbar />

          {/* Main Content Areas with code-splitting suspense */}
          <main className="flex-grow">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/courses/:courseId" element={<CourseDetails />} />
                <Route path="/about" element={<About />} />
                <Route path="/success-stories" element={<SuccessStories />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                
                {/* Fallback redirect */}
                <Route path="*" element={<Home />} />
              </Routes>
            </Suspense>
          </main>

          {/* Site Footer */}
          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
