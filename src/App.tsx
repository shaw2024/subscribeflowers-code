import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Chatbot from './components/Chatbot'
import Home from './pages/Home'
import Shop from './pages/Shop'
import About from './pages/About'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import ProductDetail from './pages/ProductDetail'
import RosesShop from './pages/RosesShop'
import AccountPreview, { PreviewCheckout } from './pages/AccountPreview'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Account from './pages/Account'
import './App.css'

function App() {
  const basename = import.meta.env.BASE_URL.endsWith('/') 
    ? import.meta.env.BASE_URL.slice(0, -1) 
    : import.meta.env.BASE_URL;

  return (
    <Router basename={basename}>
      <AuthProvider>
        <CartProvider>
          <ScrollToTop />
          <div className="app">
            <Header />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/shop/roses" element={<RosesShop />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/checkout" element={<PreviewCheckout />} />
                <Route path="/subscribe" element={<PreviewCheckout />} />
                <Route path="/subscribe/success" element={<PreviewCheckout />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/account" element={<Account />} />
                <Route path="/account-preview" element={<AccountPreview />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>
            <Footer />
            <Chatbot />
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  )
}

export default App
