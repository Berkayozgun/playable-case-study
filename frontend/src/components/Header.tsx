"use client";

import Link from "next/link";
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { useEffect, useState } from 'react';
import { ShoppingCart, User, LogOut, Shield, Menu, X } from 'lucide-react';

function ClientHeaderContent() {
  const [totalItems, setTotalItems] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const cartState = useCartStore();
  const { isAuthenticated, user, logout } = useAuthStore();

  useEffect(() => {
    setTotalItems(cartState.items.reduce((sum, item) => sum + item.quantity, 0));
    setTotalPrice(cartState.totalPrice);
  }, [cartState.items, cartState.totalPrice]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? 'glass-dark shadow-2xl'
        : 'bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900'
      }`}>
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="group flex items-center space-x-2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg font-bold text-xl">
                🛍️ ShopHub
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Cart */}
            <Link
              href="/cart"
              className="relative group flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 hover-lift"
            >
              <ShoppingCart className="w-5 h-5 text-white" />
              <span className="text-white font-medium">Sepet</span>
              {totalItems > 0 && (
                <>
                  <span className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold pulse-glow">
                    {totalItems}
                  </span>
                  <span className="text-white/80 text-sm ml-1">
                    {totalPrice.toFixed(2)} TL
                  </span>
                </>
              )}
            </Link>

            {/* Auth Section */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                {user?.role === 'admin' && (
                  <Link
                    href="/admin"
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-medium hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 hover-lift"
                  >
                    <Shield className="w-4 h-4" />
                    <span>Admin</span>
                  </Link>
                )}
                <Link
                  href="/profile"
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all duration-300 hover-lift"
                >
                  <User className="w-4 h-4" />
                  <span>{user?.name || 'Profil'}</span>
                </Link>
                <button
                  onClick={() => logout()}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-white transition-all duration-300"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Çıkış</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  href="/login"
                  className="px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition-all duration-300 hover-lift"
                >
                  Giriş
                </Link>
                <Link
                  href="/register"
                  className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover-lift"
                >
                  Kayıt Ol
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-3 pb-4 fade-in">
            <Link
              href="/cart"
              className="flex items-center justify-between px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="flex items-center space-x-2">
                <ShoppingCart className="w-5 h-5" />
                <span>Sepet</span>
              </div>
              {totalItems > 0 && (
                <span className="bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-full px-3 py-1 text-sm font-bold">
                  {totalItems} - {totalPrice.toFixed(2)} TL
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <>
                {user?.role === 'admin' && (
                  <Link
                    href="/admin"
                    className="flex items-center space-x-2 px-4 py-3 rounded-lg bg-gradient-to-r from-yellow-500 to-orange-500 text-white"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Shield className="w-5 h-5" />
                    <span>Admin Panel</span>
                  </Link>
                )}
                <Link
                  href="/profile"
                  className="flex items-center space-x-2 px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <User className="w-5 h-5" />
                  <span>Profil</span>
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center space-x-2 px-4 py-3 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Çıkış Yap</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="block px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Giriş Yap
                </Link>
                <Link
                  href="/register"
                  className="block px-4 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Kayıt Ol
                </Link>
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}

export default function Header() {
  return <ClientHeaderContent />;
}
