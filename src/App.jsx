import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Solutions from './pages/Solutions';
import SolutionDetail from './pages/SolutionDetail';
import Pricing from './pages/Pricing';
import Customers from './pages/Customers';
import CustomerDetail from './pages/CustomerDetail';
import Help from './pages/Help';
import Integrations from './pages/Integrations';
import Blog from './pages/Blog';
import Security from './pages/Security';
import About from './pages/About';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Demo from './pages/Demo';
import ContactSales from './pages/ContactSales';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';

const pageTransition = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
  transition: { duration: 0.25, ease: 'easeOut' },
};

function AnimatedPage({ children }) {
  return <motion.div {...pageTransition}>{children}</motion.div>;
}

export default function App() {
  const location = useLocation();
  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      <Navbar />
      <main className="min-h-[80vh]">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<AnimatedPage><Home /></AnimatedPage>} />
            <Route path="/products" element={<AnimatedPage><Products /></AnimatedPage>} />
            <Route path="/products/:slug" element={<AnimatedPage><ProductDetail /></AnimatedPage>} />
            <Route path="/solutions" element={<AnimatedPage><Solutions /></AnimatedPage>} />
            <Route path="/solutions/:slug" element={<AnimatedPage><SolutionDetail /></AnimatedPage>} />
            <Route path="/pricing" element={<AnimatedPage><Pricing /></AnimatedPage>} />
            <Route path="/customers" element={<AnimatedPage><Customers /></AnimatedPage>} />
            <Route path="/customers/:slug" element={<AnimatedPage><CustomerDetail /></AnimatedPage>} />
            <Route path="/resources/help" element={<AnimatedPage><Help /></AnimatedPage>} />
            <Route path="/resources/integrations" element={<AnimatedPage><Integrations /></AnimatedPage>} />
            <Route path="/resources/blog" element={<AnimatedPage><Blog /></AnimatedPage>} />
            <Route path="/security" element={<AnimatedPage><Security /></AnimatedPage>} />
            <Route path="/about" element={<AnimatedPage><About /></AnimatedPage>} />
            <Route path="/signup" element={<AnimatedPage><Signup /></AnimatedPage>} />
            <Route path="/login" element={<AnimatedPage><Login /></AnimatedPage>} />
            <Route path="/demo" element={<AnimatedPage><Demo /></AnimatedPage>} />
            <Route path="/contact-sales" element={<AnimatedPage><ContactSales /></AnimatedPage>} />
            <Route path="/policy/privacy" element={<AnimatedPage><Privacy /></AnimatedPage>} />
            <Route path="/policy/terms" element={<AnimatedPage><Terms /></AnimatedPage>} />
            <Route path="/dashboard" element={<AnimatedPage><Dashboard /></AnimatedPage>} />
            <Route path="*" element={<AnimatedPage><NotFound /></AnimatedPage>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
