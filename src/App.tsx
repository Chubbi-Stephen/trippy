import { useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import CheckoutPage from './pages/CheckoutPage';
import AdminPage from './pages/AdminPage';
import { useProductStore } from './store/productStore';

function ScrollToTop() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return null;
}

export default function App() {
  const initializeData = useProductStore((s) => s.initializeData);

  useEffect(() => {
    initializeData();
  }, [initializeData]);

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <CartSidebar />
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <ScrollToTop />
                  <HomePage />
                </>
              }
            />
            <Route
              path="/shop"
              element={
                <>
                  <ScrollToTop />
                  <ShopPage />
                </>
              }
            />
            <Route
              path="/checkout"
              element={
                <>
                  <ScrollToTop />
                  <CheckoutPage />
                </>
              }
            />
            <Route
              path="/admin"
              element={
                <>
                  <ScrollToTop />
                  <AdminPage />
                </>
              }
            />
          </Routes>
        </main>
        <Footer />

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1a1a1a',
              color: '#fff',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '500',
            },
            success: {
              iconTheme: {
                primary: '#f59e0b',
                secondary: '#fff',
              },
            },
          }}
        />
      </div>
    </HashRouter>
  );
}
