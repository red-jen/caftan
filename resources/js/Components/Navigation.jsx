import { Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { useCart } from '@/Contexts/CartContext';
import CartSidebar from '@/Components/CartSidebar';

export default function Navigation({ auth, className = "" }) {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [navbarBg, setNavbarBg] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { getCartItemsCount } = useCart();
    
    const navigation = [
        { name: 'Accueil', href: route('home'), section: 'hero' },
        { name: 'Collection', href: route('collection'), section: 'collection' },
        { name: 'Héritage', href: route('about'), section: 'heritage' },
        { name: 'Contact', href: route('contact'), section: 'contact' },
    ];

    useEffect(() => {
        // Set active section based on current route
        const path = window.location.pathname;
        if (path === route('home')) setActiveSection('hero');
        else if (path === route('collection')) setActiveSection('collection');
        else if (path === route('about')) setActiveSection('heritage');
        else if (path === route('contact')) setActiveSection('contact');
        
        // Navbar background effect on scroll
        const handleScroll = () => {
            const scrolled = window.scrollY;
            setNavbarBg(scrolled > 100);
        };

        // Close mobile menu on escape key
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setMobileMenuOpen(false);
            }
        };
        
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('keydown', handleKeyDown);
        
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
            navbarBg || !className.includes('home') 
                ? 'bg-white/95 backdrop-blur-xl shadow-2xl border-b border-amber-200' 
                : 'bg-transparent'
        } ${className}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
                <div className="flex items-center justify-between">
                    {/* Luxury Brand Logo - Mobile Optimized */}
                    <Link href={route('home')} className="flex items-center space-x-2 sm:space-x-4 group">
                        <div className="relative">
                            {/* Logo Image Container */}
                            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center transform transition-all duration-500 shadow-xl overflow-hidden">
                                <img 
                                    src="/storage/logo/maison.png"
                                    alt="Maison Ensemble Logo"
                                    className="w-8 h-8 sm:w-12 sm:h-12 object-contain"
                                    onError={(e) => {
                                        // Fallback if image fails to load
                                        e.target.style.display = 'none';
                                        e.target.parentNode.innerHTML += '<span class="text-white text-lg font-bold font-serif">M</span>';
                                        e.target.parentNode.className += ' bg-gradient-to-br from-amber-500 to-orange-600';
                                    }}
                                />
                                <div className="absolute -bottom-1 -left-1 sm:-bottom-2 sm:-left-2 w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full opacity-70 animate-pulse delay-300"></div>
                            </div>
                        </div>
                        <div className="text-left">
                            <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold text-gray-900 font-serif tracking-wider group-hover:text-amber-600 transition-colors duration-300">
                                Maison Ensemble
                            </h1>
                            <p className="text-xs text-amber-600 font-medium tracking-[0.2em] uppercase hidden sm:block">Caftans de Luxe</p>
                        </div>
                    </Link>

                    {/* Mobile Menu Button */}
                    <button 
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="lg:hidden p-3 text-gray-600 hover:text-amber-600 transition-all duration-300 hover:bg-amber-50/80 rounded-xl shadow-md hover:shadow-lg z-50"
                        aria-label="Menu"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                    
                    {/* Elegant Navigation - Desktop Only */}
                    <div className="hidden lg:flex items-center space-x-8">
                        {navigation.map((item, index) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="relative group py-2"
                            >
                                <span className={`text-sm font-medium tracking-wide transition-all duration-300 ${
                                    activeSection === item.section 
                                        ? 'text-amber-600' 
                                        : 'text-gray-700 hover:text-amber-600'
                                }`}>
                                    {item.name}
                                </span>
                                {/* Moroccan-inspired underline */}
                                <div className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-amber-500 to-orange-600 transition-all duration-300 ${
                                    activeSection === item.section ? 'w-full' : 'w-0 group-hover:w-full'
                                }`}></div>
                                {/* Floating indicator dot */}
                                <div className={`absolute -top-6 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-amber-500 rounded-full transition-all duration-300 ${
                                    activeSection === item.section ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                                }`}></div>
                            </Link>
                        ))}
                    </div>
                    
                    {/* Action Bar - Mobile Responsive */}
                    <div className="flex items-center space-x-2 sm:space-x-4">
                        {/* Wishlist - Hidden on mobile */}
                        <Link
                            href="/wishlist"
                            className="hidden sm:flex relative p-2 sm:p-3 text-gray-600 hover:text-amber-600 transition-all duration-300 hover:bg-amber-50 rounded-full"
                        >
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                        </Link>

                        {/* Cart - Mobile Optimized */}
                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="relative p-2 sm:p-3 text-gray-600 hover:text-amber-600 transition-all duration-300 hover:bg-amber-50 rounded-full"
                        >
                            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 7H6l-1-7z" />
                            </svg>
                            {getCartItemsCount() > 0 && (
                                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center font-bold shadow-lg animate-bounce">
                                    {getCartItemsCount()}
                                </span>
                            )}
                        </button>

                        {/* User Section - Mobile Optimized */}
                        {auth?.user ? (
                            <div className="flex items-center space-x-1 sm:space-x-3">
                                {auth.user.role === 'admin' && (
                                    <div className="hidden sm:block bg-gradient-to-r from-amber-500 to-orange-600 text-white px-2 sm:px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                                        👑 Admin
                                    </div>
                                )}
                                
                                <Link
                                    href={route('dashboard')}
                                    className="hidden sm:block px-2 sm:px-4 py-1 sm:py-2 text-gray-700 hover:text-amber-600 font-medium transition-colors duration-300 text-sm"
                                >
                                    {auth.user.role === 'admin' ? 'Panel Admin' : 'Mon Compte'}
                                </Link>
                                
                                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shadow-lg ${
                                    auth.user.role === 'admin' 
                                        ? 'bg-gradient-to-br from-amber-500 to-orange-600' 
                                        : 'bg-gradient-to-br from-gray-600 to-gray-700'
                                }`}>
                                    <span className="text-white text-xs sm:text-sm font-semibold">
                                        {auth.user.name.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-1 sm:space-x-3">
                                <Link
                                    href={route('login')}
                                    className="px-4 py-2 text-gray-700 hover:text-amber-600 font-medium transition-colors duration-300 text-sm"
                                >
                                    Connexion
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="px-6 py-3 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-400 hover:via-orange-400 hover:to-red-400 text-white font-medium rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl text-sm"
                                >
                                    Rejoindre
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
                
                {/* Mobile Navigation Menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden absolute top-full left-0 right-0 bg-white/96 backdrop-blur-xl shadow-2xl border-b border-amber-200 z-40">
                        <div className="px-4 py-6 space-y-2">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`block px-4 py-3 rounded-xl transition-all duration-300 text-base font-medium ${
                                        activeSection === item.section 
                                            ? 'bg-gradient-to-r from-amber-500/10 to-orange-500/10 text-amber-600 border border-amber-200' 
                                            : 'text-gray-700 hover:bg-amber-50 hover:text-amber-600'
                                    }`}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            
                            {/* Mobile User Actions */}
                            {auth?.user && (
                                <div className="border-t border-amber-100 pt-4 mt-4 space-y-2">
                                    {/* User Info */}
                                    <div className="px-4 py-2">
                                        <div className="flex items-center space-x-3">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ${
                                                auth.user.role === 'admin' 
                                                    ? 'bg-gradient-to-br from-amber-500 to-orange-600' 
                                                    : 'bg-gradient-to-br from-gray-600 to-gray-700'
                                            }`}>
                                                <span className="text-white text-sm font-semibold">
                                                    {auth.user.name.charAt(0).toUpperCase()}
                                                </span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">{auth.user.name}</p>
                                                <p className="text-xs text-gray-500">{auth.user.email}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Navigation Links */}
                                    <Link
                                        href="/wishlist"
                                        className="block px-4 py-3 rounded-xl text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-all duration-300 text-base font-medium"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        ❤️ Ma Wishlist
                                    </Link>
                                    
                                    <Link
                                        href={route('dashboard')}
                                        className="block px-4 py-3 rounded-xl text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-all duration-300 text-base font-medium"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        👤 {auth.user.role === 'admin' ? 'Panel Admin' : 'Mon Compte'}
                                    </Link>

                                    <Link
                                        href={route('profile.edit')}
                                        className="block px-4 py-3 rounded-xl text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-all duration-300 text-base font-medium"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        ⚙️ Mon Profil
                                    </Link>

                                    {auth.user.role === 'admin' && (
                                        <Link
                                            href={route('admin.panel')}
                                            className="block px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 hover:text-red-700 transition-all duration-300 text-base font-medium"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            👑 Administration
                                        </Link>
                                    )}

                                    <Link
                                        href={route('account.orders')}
                                        className="block px-4 py-3 rounded-xl text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-all duration-300 text-base font-medium"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        📦 Mes Commandes
                                    </Link>

                                    {/* Logout */}
                                    <Link
                                        href={route('logout')}
                                        method="post"
                                        as="button"
                                        className="block w-full text-left px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 hover:text-red-700 transition-all duration-300 text-base font-medium border-t border-amber-100 mt-2 pt-4"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        🚪 Déconnexion
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
            
            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div 
                    className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-30"
                    onClick={() => setMobileMenuOpen(false)}
                />
            )}
            
            {/* Cart Sidebar */}
            <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </nav>
    );
}
