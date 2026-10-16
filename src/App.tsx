import { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import CheckoutPage from './pages/CheckoutPage';
import AdminPage from './pages/AdminPage';
import AboutPage from './pages/AboutPage';
import CommissionsPage from './pages/CommissionsPage';
import { useProductStore } from './store/productStore';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname, search]);
  return null;
}

export default function App() {
  const initializeData = useProductStore((s) => s.initializeData);

  useEffect(() => { initializeData(); }, [initializeData]);

  return (
    <HashRouter>
      <div className="grain min-h-screen flex flex-col" style={{ background: 'var(--paper)' }}>
        <Navbar />
        <CartSidebar />
        <main className="flex-1">
          <Routes>
            <Route path="/"            element={<><ScrollToTop /><HomePage /></>} />
            <Route path="/shop"        element={<><ScrollToTop /><ShopPage /></>} />
            <Route path="/about"       element={<><ScrollToTop /><AboutPage /></>} />
            <Route path="/commissions" element={<><ScrollToTop /><CommissionsPage /></>} />
            <Route path="/checkout"    element={<><ScrollToTop /><CheckoutPage /></>} />
            <Route path="/admin"       element={<><ScrollToTop /><AdminPage /></>} />
          </Routes>
        </main>
        <Footer />

        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: 'var(--ink)',
              color: 'var(--white)',
              borderRadius: '0px',
              fontSize: '12px',
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              letterSpacing: '0.04em',
              border: '1px solid var(--ink-mid)',
            },
          }}
        />
      </div>
    </HashRouter>
  );
}
