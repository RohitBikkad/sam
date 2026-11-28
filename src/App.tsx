// App – Router setup
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import MobileNav from './components/MobileNav/MobileNav';

// Pages
import HomePage from './pages/Home/Home';
import ShopPage from './pages/Shop/Shop';
import ProductDetailPage from './pages/ProductDetail/ProductDetail';
import ServicesPage from './pages/Services/Services';
import ServiceDetailPage from './pages/ServiceDetail/ServiceDetail';
import CartPage from './pages/Cart/Cart';
import CheckoutPage from './pages/Checkout/Checkout';
import AccountPage from './pages/Account/Account';
import VendorRegisterPage from './pages/VendorRegister/VendorRegister';
import MobileAppPage from './pages/MobileApp/MobileApp';
import ContactPage from './pages/Contact/Contact';
import AboutPage from './pages/About/About';
import { PolicyPage } from './pages/Policy/Policy';
import { EmptyState } from './components/UI/UI';

function NotFoundPage() {
  return (
    <main id="main-content" className="page-content">
      <div className="container">
        <EmptyState
          icon="🐾"
          title="Page not found"
          description="We couldn't find that page. It may have moved or no longer exists."
          action={<Link to="/" className="btn btn--primary btn--md">Back to Home</Link>}
        />
      </div>
    </main>
  );
}

function AppRoutes() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/account/orders" element={<AccountPage />} />
        <Route path="/login" element={<AccountPage defaultMode="signin" />} />
        <Route path="/register" element={<AccountPage defaultMode="signup" />} />
        <Route path="/vendor-register" element={<VendorRegisterPage />} />
        <Route path="/mobile-app" element={<MobileAppPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/terms" element={<PolicyPage type="terms" />} />
        <Route path="/privacy" element={<PolicyPage type="privacy" />} />
        <Route path="/refund-policy" element={<PolicyPage type="refund" />} />
        <Route path="/terms-of-use" element={<PolicyPage type="terms-of-use" />} />
        <Route path="/vendor-agreement" element={<PolicyPage type="vendor-agreement" />} />
        <Route path="/help" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
      <MobileNav />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <ToastProvider>
            <AppRoutes />
          </ToastProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
