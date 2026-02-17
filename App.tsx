
import React, { useState, useEffect } from 'react';
import { Page, Product, User, CartItem } from './types';
import { apiService } from './services/apiService';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import ProductDetail from './components/ProductDetail';
import Checkout from './components/Checkout';
import Dashboard from './components/Dashboard';
import AdminPanel from './components/AdminPanel';
import Footer from './components/Footer';
import Login from './components/Login';
import Register from './components/Register';
import VerifyEmail from './components/VerifyEmail';

// YOUR ADMIN CREDENTIALS
const ADMIN_EMAIL = 'satyamcha25@gmail.com';
const ADMIN_PASS = '84529326';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('futuregen_isAdmin') === 'true');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isBanned] = useState(() => localStorage.getItem('futuregen_banned') === 'true');

  // Initial Data Load
  useEffect(() => {
    const initApp = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const fetchedProducts = await apiService.getProducts();
        setProducts(fetchedProducts);

        const savedCart = localStorage.getItem('futuregen_cart');
        if (savedCart) setCart(JSON.parse(savedCart));
        
        const savedUser = localStorage.getItem('futuregen_user');
        if (savedUser) {
          const parsedUser = JSON.parse(savedUser);
          setCurrentUser(parsedUser);
          // Only redirect if explicitly on a protected page or just starting
          if (!parsedUser.isVerified && currentPage === Page.DASHBOARD) {
            setCurrentPage(Page.VERIFY_EMAIL);
          }
        }
      } catch (err: any) {
        console.error("Initialization error:", err);
        setError("Unable to connect to the digital vault. Sync failed.");
      } finally {
        setIsLoading(false);
      }
    };

    initApp();
  }, []);

  useEffect(() => {
    localStorage.setItem('futuregen_cart', JSON.stringify(cart));
  }, [cart]);

  const navigateTo = (page: Page, product: Product | null = null) => {
    // Access control for Admin
    if (page === Page.ADMIN && !isAdmin) {
      setCurrentPage(Page.LOGIN);
      return;
    }
    
    // Access control for Users
    if (currentUser && !currentUser.isVerified && (page === Page.DASHBOARD || page === Page.CHECKOUT)) {
      setCurrentPage(Page.VERIFY_EMAIL);
      return;
    }

    setCurrentPage(page);
    if (product) setSelectedProduct(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogin = async (email: string, password?: string, isLoggingAsAdmin?: boolean) => {
    if (isLoggingAsAdmin) {
      if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
        setIsAdmin(true);
        localStorage.setItem('futuregen_isAdmin', 'true');
        navigateTo(Page.ADMIN);
        return;
      } else {
        alert("Authorization Denied: Invalid Master Credentials.");
        return;
      }
    }

    setIsLoading(true);
    try {
      const { user } = await apiService.login(email, password || '');
      setCurrentUser(user);
      localStorage.setItem('futuregen_user', JSON.stringify(user));
      
      // Auto-Admin upgrade if the email matches the master email
      if (email === ADMIN_EMAIL) {
        setIsAdmin(true);
        localStorage.setItem('futuregen_isAdmin', 'true');
      }

      navigateTo(Page.HOME);
    } catch (err: any) {
      alert(err.message || "Authentication Failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAdmin(false);
    localStorage.removeItem('futuregen_user');
    localStorage.removeItem('futuregen_isAdmin');
    localStorage.removeItem('futuregen_auth_token');
    navigateTo(Page.HOME);
  };

  const handleUpdateProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-6">
          <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
          <p className="text-gray-500 font-bold uppercase tracking-[0.3em] text-xs animate-pulse">Syncing Master Ledger...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
          <h2 className="text-xl font-bold text-white mb-2">Vault Connection Error</h2>
          <p className="text-gray-400 mb-6">{error}</p>
          <button onClick={() => window.location.reload()} className="px-6 py-2 bg-blue-600 text-white rounded-full font-bold">Retry Handshake</button>
        </div>
      );
    }

    switch (currentPage) {
      case Page.HOME:
        return (
          <>
            <Hero onExplore={() => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })} />
            <div id="products-section">
              <ProductGrid 
                products={products} 
                onSelectProduct={(p) => navigateTo(Page.PRODUCT_DETAIL, p)} 
                onAddToCart={(id) => {
                  setCart(prev => [...prev.filter(i => i.productId !== id), { productId: id, quantity: 1 }]);
                  alert('Asset reserved in cart.');
                }}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />
            </div>
          </>
        );
      case Page.LOGIN:
        return <Login onLogin={handleLogin} onNavigateRegister={() => navigateTo(Page.REGISTER)} isBanned={isBanned} />;
      case Page.ADMIN:
        return isAdmin ? <AdminPanel products={products} setProducts={handleUpdateProducts} /> : <Login onLogin={handleLogin} onNavigateRegister={() => navigateTo(Page.REGISTER)} isBanned={isBanned} />;
      case Page.PRODUCT_DETAIL:
        return selectedProduct ? (
          <ProductDetail 
            product={selectedProduct} 
            onAddToCart={(id) => setCart(prev => [...prev.filter(i => i.productId !== id), { productId: id, quantity: 1 }])}
            onBack={() => navigateTo(Page.HOME)}
            allProducts={products}
            onNavigateToProduct={(p) => navigateTo(Page.PRODUCT_DETAIL, p)}
          />
        ) : null;
      case Page.CHECKOUT:
        return <Checkout 
          cartItems={cart} 
          products={products} 
          onRemove={(id) => setCart(prev => prev.filter(item => item.productId !== id))} 
          onSuccess={(ids) => {
            if (currentUser) {
              const updatedUser = { ...currentUser, purchasedIds: [...currentUser.purchasedIds, ...ids] };
              setCurrentUser(updatedUser);
              localStorage.setItem('futuregen_user', JSON.stringify(updatedUser));
            }
            setCart([]);
            navigateTo(Page.DASHBOARD);
          }}
          onCancel={() => navigateTo(Page.HOME)}
          currentUser={currentUser}
          onLogin={() => navigateTo(Page.LOGIN)}
        />;
      case Page.DASHBOARD:
        return currentUser ? <Dashboard user={currentUser} products={products} onLogout={handleLogout} /> : <Login onLogin={handleLogin} onNavigateRegister={() => navigateTo(Page.REGISTER)} isBanned={isBanned} />;
      case Page.REGISTER:
        return <Register onRegister={(name, email) => {
          const user: User = { id: 'u_'+Date.now(), name, email, purchasedIds: [], isVerified: false };
          setCurrentUser(user);
          localStorage.setItem('futuregen_user', JSON.stringify(user));
          navigateTo(Page.VERIFY_EMAIL);
        }} onNavigateLogin={() => navigateTo(Page.LOGIN)} />;
      case Page.VERIFY_EMAIL:
        return currentUser ? <VerifyEmail userName={currentUser.name} email={currentUser.email} onVerify={() => {
          const updated = { ...currentUser, isVerified: true };
          setCurrentUser(updated);
          localStorage.setItem('futuregen_user', JSON.stringify(updated));
          navigateTo(Page.DASHBOARD);
        }} onResend={() => alert('Verification Link Resent.')} /> : <Login onLogin={handleLogin} onNavigateRegister={() => navigateTo(Page.REGISTER)} isBanned={isBanned} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <Navbar 
        onNavigate={navigateTo} 
        cartCount={cart.length} 
        currentPage={currentPage}
        user={currentUser}
        isAdmin={isAdmin}
        onLogout={handleLogout}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      <main className="flex-grow pt-16">{renderContent()}</main>
      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export default App;
