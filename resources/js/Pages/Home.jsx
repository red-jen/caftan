import { Head, Link } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import { useCart } from '@/Contexts/CartContext';
import CartSidebar from '@/Components/CartSidebar';
import AutoZoomSection from '@/Components/AutoZoomSection';

export default function Home({ auth }) {
    // Use images from public/storage/caftans with relative path format
    const caftanImages = [
        '../storage/caftans/rouge.png',
        '../storage/caftans/ooo.png',
        '../storage/caftans/oop.png',
        '../storage/caftans/pppu.png',
        '../storage/caftans/shhs.png',
        '../storage/caftans/ssjsj.png',
        '../storage/caftans/vert.png',
        '../storage/caftans/blue.png'
    ];

    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [hoveredCard, setHoveredCard] = useState(null);
    const [scrollY, setScrollY] = useState(0);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [navbarBg, setNavbarBg] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const heroRef = useRef(null);

    const { getCartItemsCount } = useCart();

    useEffect(() => {
        // Auto-rotate hero images
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % caftanImages.length);
        }, 5000);

        // Advanced scroll effects
        const handleScroll = () => {
            const scrolled = window.scrollY;
            setScrollY(scrolled);
            setNavbarBg(scrolled > 100);
            
            // Determine active section
            if (scrolled < window.innerHeight) setActiveSection('hero');
            else if (scrolled < window.innerHeight * 2) setActiveSection('collection');
            else if (scrolled < window.innerHeight * 3) setActiveSection('heritage');
            else setActiveSection('contact');
        };

        // Mouse parallax effect
        const handleMouseMove = (e) => {
            setMousePosition({
                x: (e.clientX - window.innerWidth / 2) / 30,
                y: (e.clientY - window.innerHeight / 2) / 30
            });
        };

        // Close mobile menu on escape key
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setMobileMenuOpen(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('keydown', handleKeyDown);
        
        return () => {
            clearInterval(interval);
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % caftanImages.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + caftanImages.length) % caftanImages.length);
    };

    const navigation = [
        { name: 'Accueil', href: route('home'), section: 'hero' },
        { name: 'Collection', href: route('collection'), section: 'collection' },
        { name: 'Héritage', href: '#heritage', section: 'heritage' },
        { name: 'Contact', href: route('contact'), section: 'contact' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 overflow-x-hidden relative">
            <Head title="Maison Ensemble - Caftans Marocains de Luxe" />
            
            {/* Unified background elements */}
            <div className="fixed inset-0 pointer-events-none">
                {/* Flowing curves between sections */}
                <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1920 1080" preserveAspectRatio="none">
                    <defs>
                        <linearGradient id="sectionFlow" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="rgba(251, 191, 36, 0.1)" />
                            <stop offset="50%" stopColor="rgba(251, 146, 60, 0.05)" />
                            <stop offset="100%" stopColor="rgba(239, 68, 68, 0.1)" />
                        </linearGradient>
                    </defs>
                    <path d="M0,0 Q480,100 960,80 T1920,60 L1920,200 Q1440,150 960,180 T0,160 Z" fill="url(#sectionFlow)" />
                    <path d="M0,300 Q480,350 960,330 T1920,310 L1920,450 Q1440,400 960,430 T0,410 Z" fill="url(#sectionFlow)" opacity="0.5" />
                    <path d="M0,600 Q480,650 960,630 T1920,610 L1920,750 Q1440,700 960,730 T0,710 Z" fill="url(#sectionFlow)" opacity="0.3" />
                </svg>
                
                {/* Floating ornamental elements */}
                <div className="absolute top-20 left-10 w-4 h-4 bg-amber-400/20 rounded-full animate-pulse"></div>
                <div className="absolute top-40 right-20 w-6 h-6 bg-orange-300/15 rounded-full animate-pulse delay-1000"></div>
                <div className="absolute top-96 left-1/3 w-3 h-3 bg-red-400/25 rounded-full animate-pulse delay-2000"></div>
                <div className="absolute bottom-40 right-10 w-5 h-5 bg-yellow-400/20 rounded-full animate-pulse delay-500"></div>
            </div>
            
            {/* Enhanced Navbar with Moroccan Elegance - Mobile Responsive */}
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
                navbarBg 
                    ? 'bg-white/95 backdrop-blur-xl shadow-2xl border-b border-amber-200' 
                    : 'bg-transparent'
            }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
                    <div className="flex items-center justify-between">
                        {/* Luxury Brand Logo - Mobile Optimized */}
                        <Link href={route('home')} className="flex items-center space-x-2 sm:space-x-4 group">
                            <div className="relative">
                                {/* Logo Image Container */}
                                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center transform transition-all duration-500 shadow-xl overflow-hidden">
                                    <img 
                                        src="../storage/logo/maison.png"
                                        alt="Maison Ensemble Logo"
                                        className="w-8 h-8 sm:w-12 sm:h-12 object-contain"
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
                            {auth.user ? (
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

                {/* Mobile Menu Overlay */}
                {mobileMenuOpen && (
                    <div 
                        className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-30"
                        onClick={() => setMobileMenuOpen(false)}
                    />
                )}
            </nav>
            
            {/* Hero Section - Cinematic Design with Flow - Mobile Responsive */}
            <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
                {/* Background with Moroccan patterns */}
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-900/10 via-orange-900/5 to-red-900/10"></div>
                    {/* Decorative Moroccan elements - Lower z-index - Mobile Responsive */}
                    <div className="absolute top-10 sm:top-20 left-4 sm:left-20 w-16 h-16 sm:w-32 sm:h-32 bg-gradient-to-br from-amber-200/20 to-orange-300/20 rounded-full blur-2xl animate-pulse -z-10"></div>
                    <div className="absolute bottom-10 sm:bottom-20 right-4 sm:right-20 w-24 h-24 sm:w-48 sm:h-48 bg-gradient-to-br from-red-200/10 to-pink-300/10 rounded-full blur-3xl animate-pulse delay-1000 -z-10"></div>
                </div>

                {/* Dynamic Image Composition - Mobile Responsive */}
                <div className="absolute inset-0">
                    {/* Main Hero Image - Mobile Responsive */}
                    <div 
                        className="absolute top-16 sm:top-20 right-2 sm:right-10 w-48 h-64 sm:w-72 sm:h-96 lg:w-96 lg:h-[500px] overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl transform rotate-3 sm:rotate-6 hover:rotate-1 sm:hover:rotate-3 transition-all duration-700"
                        style={{ 
                            transform: `translate3d(${mousePosition.x * 0.3}px, ${mousePosition.y * 0.2}px, 0) rotate(${window.innerWidth < 640 ? '3deg' : '6deg'}) translateY(${scrollY * -0.1}px)` 
                        }}
                    >
                        <img 
                            src={caftanImages[currentImageIndex]}
                            alt="Caftan de luxe"
                            className="w-full h-full object-cover transition-all duration-1000 hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                        {/* Moroccan border decoration */}
                        <div className="absolute -inset-2 sm:-inset-3 bg-gradient-to-br from-amber-400/20 via-orange-500/20 to-red-500/20 rounded-2xl sm:rounded-3xl -z-10 blur-sm"></div>
                    </div>
                    
                    {/* Secondary floating images - Hidden on mobile */}
                    <div 
                        className="hidden lg:block absolute top-32 left-20 w-64 h-80 overflow-hidden rounded-2xl shadow-xl transform -rotate-12 hover:-rotate-6 transition-all duration-700"
                        style={{ 
                            transform: `translate3d(${mousePosition.x * -0.3}px, ${mousePosition.y * 0.2}px, 0) rotate(-12deg) translateY(${scrollY * 0.05}px)` 
                        }}
                    >
                        <img 
                            src={caftanImages[(currentImageIndex + 1) % caftanImages.length]}
                            alt="Collection"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute -inset-2 bg-gradient-to-br from-white/30 via-amber-200/30 to-orange-300/30 rounded-2xl -z-10"></div>
                    </div>
                    
                    <div 
                        className="hidden md:block absolute bottom-24 left-1/4 lg:left-1/3 w-32 h-40 sm:w-48 sm:h-60 overflow-hidden rounded-2xl shadow-lg transform rotate-6 sm:rotate-12 hover:rotate-3 sm:hover:rotate-6 transition-all duration-700"
                        style={{ 
                            transform: `translate3d(${mousePosition.x * 0.4}px, ${mousePosition.y * -0.2}px, 0) rotate(${window.innerWidth < 640 ? '6deg' : '12deg'}) translateY(${scrollY * -0.08}px)` 
                        }}
                    >
                        <img 
                            src={caftanImages[(currentImageIndex + 2) % caftanImages.length]}
                            alt="Détail artisanal"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                </div>

                {/* Hero Content - Mobile Responsive */}
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-32">
                    <div className="max-w-full sm:max-w-2xl">
                        {/* Badge - Mobile Responsive */}
                        <div className="inline-flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8 px-4 sm:px-6 py-2 sm:py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-amber-200">
                            <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                            <span className="text-amber-700 text-xs sm:text-sm font-medium tracking-wide">Collection Exclusive 2025</span>
                        </div>
                        
                        {/* Main Heading - Mobile Responsive */}
                        <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
                            Caftans
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 animate-gradient">
                                Marocains
                            </span>
                            <span className="block text-xl sm:text-3xl lg:text-4xl xl:text-5xl font-light text-gray-700 mt-1 sm:mt-2">
                                de Prestige
                            </span>
                        </h1>
                        
                        <p className="text-base sm:text-lg lg:text-xl xl:text-2xl text-gray-600 mb-8 sm:mb-10 leading-relaxed">
                            Où l'artisanat traditionnel marocain rencontre l'élégance contemporaine. 
                            Chaque pièce raconte une histoire de beauté intemporelle.
                        </p>
                        
                        {/* Action Buttons - Mobile Responsive */}
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-8 sm:mb-12">
                            <Link 
                                href={route('collection')}
                                className="group relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white px-6 sm:px-10 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg tracking-wide transition-all duration-500 hover:shadow-2xl hover:scale-105"
                            >
                                <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
                                    <span className="hidden sm:inline">Découvrir la Collection</span>
                                    <span className="sm:hidden">Découvrir</span>
                                    <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </span>
                                {/* Shimmer effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                            </Link>
                            
                            <Link 
                                href={route('contact')}
                                className="group border-2 border-amber-300 text-amber-700 hover:bg-amber-50 px-6 sm:px-10 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg tracking-wide transition-all duration-300 relative overflow-hidden"
                            >
                                <span className="relative z-10">
                                    <span className="hidden sm:inline">Consultation Privée</span>
                                    <span className="sm:hidden">Contact</span>
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-amber-50/0 via-amber-50/50 to-amber-50/0 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                            </Link>
                        </div>

                        {/* Social Proof - Mobile Responsive */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6 text-amber-700">
                            <div className="flex -space-x-2">
                                {[1,2,3,4,5].map(i => (
                                    <div key={i} className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-amber-400 via-orange-500 to-red-500 rounded-full border-2 sm:border-3 border-white shadow-lg"></div>
                                ))}
                            </div>
                            <span className="text-xs sm:text-sm font-medium">+2000 femmes élégantes nous font confiance</span>
                        </div>
                    </div>
                </div>

                {/* Navigation Controls - Mobile Responsive */}
                <div className="absolute bottom-6 sm:bottom-12 right-4 sm:right-12 flex gap-2 sm:gap-3">
                    <button 
                        onClick={prevImage}
                        className="w-10 h-10 sm:w-12 sm:h-12 bg-white/90 hover:bg-white backdrop-blur-sm border border-amber-200 rounded-full flex items-center justify-center text-amber-600 hover:text-amber-700 transition-all duration-300 hover:scale-110 shadow-lg"
                    >
                        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button 
                        onClick={nextImage}
                        className="w-12 h-12 bg-white/90 hover:bg-white backdrop-blur-sm border border-amber-200 rounded-full flex items-center justify-center text-amber-600 hover:text-amber-700 transition-all duration-300 hover:scale-110 shadow-lg"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>

                {/* Section Transition Element */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white via-white/50 to-transparent"></div>
            </section>

            {/* Auto-Zoom Interactive Section */}
            <AutoZoomSection caftanImages={caftanImages} />

            {/* Collection Showcase - Elegant Grid */}
            <section className="relative py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-4 mb-6">
                            <div className="w-8 h-0.5 bg-amber-500"></div>
                            <span className="text-amber-600 text-sm tracking-[0.3em] uppercase font-medium">Notre Signature</span>
                            <div className="w-8 h-0.5 bg-amber-500"></div>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                            Collection
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
                                Premium
                            </span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                            Chaque caftan est une œuvre d'art unique, méticuleusement conçue pour célébrer 
                            la féminité avec une élégance intemporelle.
                        </p>
                    </div>

                    {/* Masonry Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        {caftanImages.slice(0, 8).map((image, index) => (
                            <div 
                                key={index}
                                className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 ${
                                    index === 0 ? 'md:col-span-2 md:row-span-2' :
                                    index === 3 ? 'lg:row-span-2' :
                                    index === 6 ? 'md:col-span-2' : ''
                                }`}
                                style={{ 
                                    height: index === 0 ? '400px' : 
                                           index === 3 ? '400px' : '200px'
                                }}
                                onMouseEnter={() => setHoveredCard(index)}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                <img 
                                    src={image}
                                    alt={`Caftan ${index + 1}`}
                                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                                    <h3 className="text-white font-semibold text-lg mb-1">Caftan Royal</h3>
                                    <p className="text-white/80 text-sm">Collection Prestige</p>
                                </div>
                                {hoveredCard === index && (
                                    <div className="absolute top-4 right-4">
                                        <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-amber-600 hover:bg-white transition-colors duration-200">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                            </svg>
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Call to Action */}
                    <div className="text-center">
                        <Link 
                            href={route('collection')}
                            className="inline-flex items-center gap-4 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white px-12 py-4 rounded-full text-lg font-semibold tracking-wide transition-all duration-500 hover:shadow-2xl hover:scale-105 group"
                        >
                            <span>Explorer Toute la Collection</span>
                            <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Elegance Section with Background */}
            <section className="relative py-32 overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img 
                        src="../storage/background/Rissani-Palace-re-sized.jpg"
                        alt="Palace Background"
                        className="w-full h-full object-cover"
                        style={{ filter: 'sepia(20%) brightness(0.8)' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-amber-900/60"></div>
                </div>

                <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                    <div className="inline-flex items-center gap-4 mb-8">
                        <div className="w-12 h-0.5 bg-amber-400"></div>
                        <span className="text-amber-400 text-sm tracking-[0.3em] uppercase font-medium">Excellence</span>
                        <div className="w-12 h-0.5 bg-amber-400"></div>
                    </div>
                    
                    <h2 className="text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
                        L'Art de 
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400">
                            l'Élégance
                        </span>
                    </h2>
                    
                    <p className="text-2xl text-amber-100 mb-12 leading-relaxed font-light">
                        "Chaque femme mérite de se sentir exceptionnelle. Nos caftans transforment chaque moment en une célébration de votre beauté unique."
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Link 
                            href={route('collection')}
                            className="group relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white px-10 py-4 rounded-full font-semibold text-lg tracking-wide transition-all duration-500 hover:shadow-2xl hover:scale-105"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-3">
                                Découvrir nos Créations
                                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </span>
                            {/* Shimmer effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                        </Link>
                        
                        <Link 
                            href={route('contact')}
                            className="group border-2 border-amber-400 text-amber-400 hover:bg-amber-400/10 backdrop-blur-sm px-10 py-4 rounded-full font-semibold text-lg tracking-wide transition-all duration-300 relative overflow-hidden"
                        >
                            <span className="relative z-10">Rendez-vous Privé</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-amber-400/0 via-amber-400/10 to-amber-400/0 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Heritage Section */}
            <section id="heritage" className="relative py-24 overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img 
                        src="../storage/background/Rissani-Palace-re-sized.jpg"
                        alt="Rissani Palace Background"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-900/85 via-orange-900/80 to-red-900/85"></div>
                    <div className="absolute inset-0 bg-black/30"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Content */}
                        <div className="space-y-8">
                            <div>
                                <div className="inline-flex items-center gap-4 mb-6">
                                    <div className="w-8 h-0.5 bg-amber-400"></div>
                                    <span className="text-amber-400 text-sm tracking-[0.3em] uppercase font-medium">Notre Histoire</span>
                                </div>
                                <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                                    Héritage
                                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
                                        Artisanal
                                    </span>
                                </h2>
                                <p className="text-xl text-amber-100 leading-relaxed mb-8">
                                    Depuis plus de 25 ans, nous perpétuons l'art ancestral du caftan marocain, 
                                    transmettant les techniques traditionnelles de génération en génération.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-amber-400/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0 border border-amber-400/30">
                                        <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-white mb-2">Savoir-faire Authentique</h3>
                                        <p className="text-amber-100/80 leading-relaxed">Chaque caftan est confectionné à la main par nos maîtres artisans, préservant les techniques traditionnelles du Maroc.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-amber-400/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0 border border-amber-400/30">
                                        <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-white mb-2">Qualité Premium</h3>
                                        <p className="text-amber-100/80 leading-relaxed">Nous sélectionnons uniquement les matières les plus nobles : soies de Fès, brocarts dorés et perles d'exception.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-amber-400/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0 border border-amber-400/30">
                                        <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-white mb-2">Innovation Respectueuse</h3>
                                        <p className="text-amber-100/80 leading-relaxed">Nous réinventons constamment nos créations tout en respectant l'essence culturelle de nos traditions.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Visual Showcase */}
                        <div className="relative">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-6">
                                    <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-xl backdrop-blur-sm border border-white/20">
                                        <img 
                                            src={caftanImages[0]}
                                            alt="Artisan au travail"
                                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                        />
                                    </div>
                                    <div className="aspect-square overflow-hidden rounded-2xl shadow-lg backdrop-blur-sm border border-white/20">
                                        <img 
                                            src={caftanImages[1]}
                                            alt="Détails broderie"
                                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-6 pt-12">
                                    <div className="aspect-square overflow-hidden rounded-2xl shadow-lg backdrop-blur-sm border border-white/20">
                                        <img 
                                            src={caftanImages[2]}
                                            alt="Matières nobles"
                                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                        />
                                    </div>
                                    <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-xl backdrop-blur-sm border border-white/20">
                                        <img 
                                            src={caftanImages[3]}
                                            alt="Finitions manuelles"
                                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                        />
                                    </div>
                                </div>
                            </div>
                            
                            {/* Decorative Elements */}
                            <div className="absolute -top-8 -left-8 w-16 h-16 bg-amber-400/20 rounded-full blur-xl"></div>
                            <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-orange-400/15 rounded-full blur-xl"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section id="contact" className="relative py-24 overflow-hidden">
                {/* Unified flowing background */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900/95 via-amber-900/90 to-orange-900/85"></div>
                
                {/* Flowing SVG curves from previous section */}
                <svg className="absolute top-0 left-0 w-full h-32" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M0,120 C300,20 500,80 1200,0 L1200,0 L0,0 Z" fill="white" />
                </svg>
                
                {/* Floating ornamental elements */}
                <div className="absolute top-20 left-16 w-24 h-24 bg-gradient-to-br from-amber-400/20 via-orange-400/15 to-red-400/10 rounded-full blur-2xl animate-pulse"></div>
                <div className="absolute bottom-32 right-20 w-40 h-40 bg-gradient-to-br from-orange-400/15 via-red-400/10 to-pink-400/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-br from-amber-300/25 to-orange-300/15 rounded-full blur-xl animate-bounce"></div>

                <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
                    {/* Enhanced badge - Mobile Responsive */}
                    <div className="inline-flex items-center gap-2 sm:gap-4 mb-6 sm:mb-8 px-4 sm:px-6 py-2 sm:py-3 bg-white/10 backdrop-blur-sm rounded-full border border-amber-400/30">
                        <div className="w-4 sm:w-8 h-0.5 bg-gradient-to-r from-amber-400 to-orange-400"></div>
                        <span className="text-amber-400 text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase font-medium">Restez Connecté</span>
                        <div className="w-4 sm:w-8 h-0.5 bg-gradient-to-r from-orange-400 to-amber-400"></div>
                    </div>
                    
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
                        Rejoignez Notre
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 animate-gradient">
                            Communauté
                        </span>
                    </h2>
                    
                    <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-8 sm:mb-12 leading-relaxed max-w-2xl mx-auto">
                        Soyez les premières informées de nos nouvelles collections, événements exclusifs et offres spéciales.
                    </p>
                    
                    {/* Enhanced form with flowing design - Mobile Responsive */}
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-lg mx-auto mb-8 sm:mb-12">
                        <div className="relative flex-1">
                            <input
                                type="email"
                                placeholder="Votre adresse email"
                                className="w-full px-4 sm:px-6 py-3 sm:py-4 bg-white/10 border border-white/20 rounded-full focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 outline-none text-white placeholder-white/60 backdrop-blur-sm transition-all duration-300 text-sm sm:text-base"
                            />
                            {/* Input decoration */}
                            <div className="absolute inset-0 bg-gradient-to-r from-amber-400/5 via-orange-400/5 to-red-400/5 rounded-full opacity-0 focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                        </div>
                        <button className="group relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-600 to-red-500 hover:from-amber-400 hover:via-orange-500 hover:to-red-400 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-2xl hover:scale-105 text-sm sm:text-base">
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                S'inscrire
                                <svg className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </span>
                            {/* Shimmer effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                        </button>
                    </div>
                    
                    {/* Enhanced social links with flow */}
                    <div className="flex justify-center gap-6">
                        <a href="#" className="group w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white hover:text-amber-400 transition-all duration-300 backdrop-blur-sm hover:scale-110 border border-white/10 hover:border-amber-400/30">
                            <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                            </svg>
                        </a>
                        <a href="#" className="group w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white hover:text-amber-400 transition-all duration-300 backdrop-blur-sm hover:scale-110 border border-white/10 hover:border-amber-400/30">
                            <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                            </svg>
                        </a>
                        <a href="#" className="group w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white hover:text-amber-400 transition-all duration-300 backdrop-blur-sm hover:scale-110 border border-white/10 hover:border-amber-400/30">
                            <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </section>

            {/* Cart Sidebar */}
            <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </div>
    );
}

