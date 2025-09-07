import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import { Link, usePage } from '@inertiajs/react';
import React, { useState } from 'react';
import { useCart } from '@/Contexts/CartContext';
import CartSidebar from '@/Components/CartSidebar';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { getCartItemsCount } = useCart();

    // Auto-redirect admins to admin panel if they're on regular dashboard
    React.useEffect(() => {
        if (user.role === 'admin' && route().current('dashboard')) {
            window.location.href = route('admin.dashboard');
        }
    }, [user.role]);

    const navigation = [
        { name: 'Home', href: route('home') },
        { name: 'Collection', href: route('collection') },
        { name: 'About', href: route('about') },
        { name: 'Contact', href: route('contact') },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
            {/* Floating Wind Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-amber-200/30 to-orange-300/30 rounded-full blur-3xl animate-float"></div>
                <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-br from-orange-200/30 to-red-300/30 rounded-full blur-3xl animate-float delay-1000"></div>
                <div className="absolute top-1/3 right-10 w-24 h-24 bg-gradient-to-br from-yellow-200/30 to-amber-300/30 rounded-full blur-2xl animate-float delay-500"></div>
            </div>

            {/* Navigation */}
            <nav className="relative z-50 flex items-center justify-between p-6">
                <Link href={route('home')} className="flex items-center space-x-3 group">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-600 via-orange-600 to-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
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
                            className="text-gray-700 hover:text-amber-600 font-medium transition-colors duration-300 hover:scale-105"
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
                
                <div className="flex items-center space-x-4">
                    {/* Wishlist Button */}
                    <Link
                        href="/wishlist"
                        className="relative p-2 text-gray-700 hover:text-amber-600 transition-colors duration-300"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </Link>

                    {/* Cart Button */}
                    <button
                        onClick={() => setIsCartOpen(true)}
                        className="relative p-2 text-gray-700 hover:text-amber-600 transition-colors duration-300"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 7H6l-1-7z" />
                        </svg>
                        {getCartItemsCount() > 0 && (
                            <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                                {getCartItemsCount()}
                            </span>
                        )}
                    </button>

                    {/* Orders Link */}
                    <Link
                        href={route('account.orders')}
                        className="px-4 py-2 text-gray-700 hover:text-amber-600 font-medium transition-colors duration-300"
                    >
                        My Orders
                    </Link>

                    {/* User Dropdown */}
                    <div className="relative">
                        <Dropdown>
                            <Dropdown.Trigger>
                                <span className="inline-flex rounded-md">
                                    <button
                                        type="button"
                                        className="inline-flex items-center rounded-md border border-transparent bg-white/80 backdrop-blur-sm px-3 py-2 text-sm font-medium leading-4 text-gray-700 transition duration-150 ease-in-out hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 shadow-sm"
                                    >
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 ${
                                            user.role === 'admin' 
                                                ? 'bg-gradient-to-br from-red-500 to-red-600' 
                                                : 'bg-gradient-to-br from-amber-600 to-orange-600'
                                        }`}>
                                            <span className="text-white text-xs font-bold">
                                                {user.name.charAt(0).toUpperCase()}
                                            </span>
                                        </div>
                                        {user.name}

                                        <svg
                                            className="-me-0.5 ms-2 h-4 w-4"
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </button>
                                </span>
                            </Dropdown.Trigger>

                            <Dropdown.Content>
                                <Dropdown.Link href={route('profile.edit')}>
                                    Profile
                                </Dropdown.Link>
                                {user.role === 'admin' && (
                                    <Dropdown.Link href={route('admin.dashboard')}>
                                        Admin Panel
                                    </Dropdown.Link>
                                )}
                                <Dropdown.Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                >
                                    Log Out
                                </Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                </div>

                {/* Cart Sidebar */}
                <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
            </nav>

            {header && (
                <header className="relative z-10 bg-white/80 backdrop-blur-sm shadow-sm border-b border-amber-100">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            <main className="relative z-10">{children}</main>

            {/* Footer */}
            <footer className="relative z-10 max-w-7xl mx-auto px-6 py-12 text-center border-t border-gray-200/50">
                <div className="flex items-center justify-center space-x-3 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-amber-600 to-orange-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold font-serif">Q</span>
                    </div>
                    <span className="text-2xl font-bold text-gray-900 font-serif">QeftAN</span>
                </div>
                <p className="text-gray-600 mb-6">Authentic Moroccan Caftans - Where Tradition Meets Elegance</p>
                <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
                    <span>© 2025 QeftAN. All rights reserved.</span>
                    <span>•</span>
                    <span>Handcrafted in Morocco</span>
                    <span>•</span>
                    <span>Worldwide Shipping</span>
                </div>
            </footer>
        </div>
    );
}
