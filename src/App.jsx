import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AuthProvider } from './context/AuthContext';
import SplashScreen from './components/SplashScreen';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Existing Pages
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CategoryPage from './pages/CategoryPage';
import ModelsPage from './pages/ModelsPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';

// Account Pages
import AccountLayout from './pages/account/AccountLayout';
import AccountOverview from './pages/account/AccountOverview';
import MyOrders from './pages/account/MyOrders';
import OrderDetails from './pages/account/OrderDetails';
import DeliveryAddress from './pages/account/DeliveryAddress';
import PersonalInfo from './pages/account/PersonalInfo';
import MyReviews from './pages/account/MyReviews';
import HelpSupport from './pages/account/HelpSupport';

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <SplashScreen />
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="product" element={<ProductPage />} />
              <Route path="category" element={<CategoryPage />} />
              <Route path="models" element={<ModelsPage />} />
              <Route path="cart" element={<CartPage />} />
              <Route path="wishlist" element={<WishlistPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="login" element={<LoginPage />} />

              {/* Protected Account Routes */}
              <Route path="account" element={
                <ProtectedRoute>
                  <AccountLayout />
                </ProtectedRoute>
              }>
                <Route index element={<AccountOverview />} />
                <Route path="orders" element={<MyOrders />} />
                <Route path="orders/:orderId" element={<OrderDetails />} />
                <Route path="address" element={<DeliveryAddress />} />
                <Route path="profile" element={<PersonalInfo />} />
                <Route path="reviews" element={<MyReviews />} />
                <Route path="support" element={<HelpSupport />} />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </Router>
      </AppProvider>
    </AuthProvider>
  );
}
