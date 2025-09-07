import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { useCart } from '@/Contexts/CartContext';
import CartSidebar from '@/Components/CartSidebar';

export default function Navigation({ auth, className = "" }) {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { getCartItemsCount } = useCart();
    
    const navigation = [
        { name: 'Home', href: route('home') },
        { name: 'Collection', href: route('collection') },
        { name: 'About', href: route('about') },
        { name: 'Contact', href: route('contact') },
    ];

    return (
        <nav className={`relative z-50 flex items-center justify-between p-6 bg-white/80 backdrop-blur-lg border-b border-gray-200 ${className}`}>
            <Link href={route('home')} className="flex items-center space-x-3 group">
                <div className="w-12 h-12 bg-gray-900 border border-gray-300 flex items-center justify-center group-hover:bg-gray-800 transition-all duration-300">
                    <span className="text-white text-lg font-bold font-serif">Q</span>
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 font-serif tracking-wide">QeftAN</h1>
                    <p className="text-xs text-gray-600 font-medium">Authentic Moroccan Caftans</p>
                </div>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
                {navigation.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className="text-gray-700 hover:text-gray-900 font-medium transition-colors duration-300 relative group"
                    >
                        {item.name}
                        <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gray-900 transition-all duration-300 group-hover:w-full"></div>
                    </Link>
                ))}
            </div>
            
            <div className="flex items-center space-x-4">
                {/* Wishlist Button */}
                <Link
                    href="/wishlist"
                    className="relative p-2 text-gray-700 hover:text-gray-900 transition-colors duration-300"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </Link>

                {/* Cart Button */}
                <button
                    onClick={() => setIsCartOpen(true)}
                    className="relative p-2 text-gray-700 hover:text-gray-900 transition-colors duration-300"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 7H6l-1-7z" />
                    </svg>
                    {getCartItemsCount() > 0 && (
                        <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                            {getCartItemsCount()}
                        </span>
                    )}
                </button>

                {auth.user ? (
                    <div className="flex items-center space-x-4">
                        {/* Admin indicator */}
                        {auth.user.role === 'admin' && (
                            <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                                👑 Admin
                            </div>
                        )}
                        
                        <Link
                            href={route('dashboard')}
                            className="px-6 py-2 text-gray-700 hover:text-gray-900 font-medium transition-colors duration-300"
                        >
                            {auth.user.role === 'admin' ? 'Admin Panel' : 'Dashboard'}
                        </Link>
                        
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            auth.user.role === 'admin' 
                                ? 'bg-red-600' 
                                : 'bg-gray-900'
                        }`}>
                            <span className="text-white text-sm font-semibold">
                                {auth.user.name.charAt(0).toUpperCase()}
                            </span>
                        </div>
                    </div>
                ) : (
                    <>
                        <Link
                            href={route('login')}
                            className="px-6 py-2 text-gray-700 hover:text-gray-900 font-medium transition-colors duration-300"
                        >
                            Sign In
                        </Link>
                        <Link
                            href={route('register')}
                            className="px-6 py-2 bg-gray-900 text-white font-medium hover:bg-gray-800 transition-all duration-300"
                        >
                            Join Us
                        </Link>
                    </>
                )}
            </div>
            
            {/* Cart Sidebar */}
            <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </nav>
    );
}
