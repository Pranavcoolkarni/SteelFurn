import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// Layout components (We will build these next)
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Store from './pages/Store';
import ProductDetail from './pages/ProductDetail';
import Dashboard from './pages/Dashboard';
import Checkout from './pages/Checkout';
import AdminPanel from './pages/AdminPanel';
import Wholesale from './pages/Wholesale';
import AIBuilder from './pages/AIBuilder';
import Cart from './pages/Cart';
import About from './pages/About';
import Contact from './pages/Contact';
import ProtectedRoute from './components/routing/ProtectedRoute';


function App() {
  // TODO: These will eventually come from Redux state (e.g., useSelector)
  const isAuthenticated = true; // Set to true to test
  const isAdmin = true; 
  const cartItemsCount = 1; // Example to protect checkout

  return (
    <Router>
      <Routes>
        <Route element={<MainLayout />}>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/store" element={<Store />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/wholesale" element={<Wholesale />} />
          <Route path="/ai" element={<AIBuilder />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {/* <Route path="/dashboard" element={<Dashboard />}/> */}
          
          {/* Protected Route: Requires Items in Cart */}
          <Route element={<ProtectedRoute isAllowed={cartItemsCount > 0} redirectPath="/store" />}>
            <Route path="/checkout" element={<Checkout />} />
          </Route>

          {/* Protected Route: Requires Authentication */}
          <Route element={<ProtectedRoute isAllowed={isAuthenticated} redirectPath="/" />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>

          {/* Protected Route: Requires Admin Role */}
          <Route element={<ProtectedRoute isAllowed={isAdmin} redirectPath="/" />}>
            <Route path="/admin" element={<AdminPanel />} />
            {/* <Route path="/admin" element={<AdminPanel />} /> */}
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;