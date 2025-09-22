import { Head, Link } from '@inertiajs/react';
import Navigation from '@/Components/Navigation';

export default function MainLayout({ auth = null, title, children, className = "" }) {
    const isHome = className.includes('home');
    
    return (
        <>
            <Head title={title || "Maison Ensemble - Caftans Marocains de Luxe"} />
            <div className={`min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 ${className}`}>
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

                <Navigation auth={auth} className={isHome ? 'home' : ''} />
                
                <main className="relative z-10 pt-20 sm:pt-24">
                    {children}
                </main>

                {/* Enhanced Moroccan-inspired Footer */}
                <footer className="relative z-10 border-t border-amber-200/50 bg-white/80 backdrop-blur-md">
                    <div className="max-w-7xl mx-auto px-6 py-16">
                        <div className="flex flex-col items-center justify-center">
                            {/* Logo & Brand */}
                            <div className="flex items-center justify-center gap-3 mb-8">
                                <div className="relative">
                                    <div className="w-14 h-14 rounded-xl overflow-hidden shadow-lg">
                                        <img 
                                            src="../storage/logo/maison.png"
                                            alt="Maison Ensemble Logo"
                                            className="w-full h-full object-contain"
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                                e.target.parentNode.innerHTML += '<span class="text-white text-lg font-bold">M</span>';
                                                e.target.parentNode.className += ' bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center';
                                            }}
                                        />
                                    </div>
                                    <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-red-500 rounded-full opacity-70"></div>
                                </div>
                                <div className="text-center">
                                    <h2 className="text-2xl font-bold text-gray-900 font-serif">Maison Ensemble</h2>
                                    <p className="text-sm text-amber-600 tracking-wider">Artisanat Marocain d'Exception</p>
                                </div>
                            </div>
                            
                            {/* Moroccan-inspired divider */}
                            <div className="flex items-center justify-center gap-4 my-8">
                                <div className="w-20 h-0.5 bg-gradient-to-r from-amber-300 to-amber-500"></div>
                                <div className="w-3 h-3 bg-amber-500 rounded-full transform rotate-45"></div>
                                <div className="w-20 h-0.5 bg-gradient-to-r from-amber-500 to-amber-300"></div>
                            </div>
                            
                            {/* Links & Info */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-3xl mb-12">
                                <div className="text-center">
                                    <h3 className="font-medium text-gray-900 mb-4">Navigation</h3>
                                    <div className="flex flex-col space-y-2 text-gray-600">
                                        <Link href={route('home')} className="hover:text-amber-600 transition-colors">Accueil</Link>
                                        <Link href={route('collection')} className="hover:text-amber-600 transition-colors">Collection</Link>
                                        <Link href={route('about')} className="hover:text-amber-600 transition-colors">Héritage</Link>
                                        <Link href={route('contact')} className="hover:text-amber-600 transition-colors">Contact</Link>
                                    </div>
                                </div>
                                
                                <div className="text-center">
                                    <h3 className="font-medium text-gray-900 mb-4">Contact</h3>
                                    <div className="flex flex-col space-y-2 text-gray-600">
                                        <p>Médina de Fès, Maroc</p>
                                        <p>contact@maison-ensemble.com</p>
                                        <p>+212 661 234 567</p>
                                    </div>
                                </div>
                                
                                <div className="text-center">
                                    <h3 className="font-medium text-gray-900 mb-4">Suivez-nous</h3>
                                    <div className="flex justify-center space-x-4">
                                        <a href="#" className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white hover:scale-110 transition-transform">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                                            </svg>
                                        </a>
                                        <a href="#" className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white hover:scale-110 transition-transform">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                                            </svg>
                                        </a>
                                        <a href="#" className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white hover:scale-110 transition-transform">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Copyright with Moroccan-inspired border */}
                            <div className="border-t border-amber-200/50 pt-8 text-center text-sm text-gray-600 max-w-3xl mx-auto">
                                <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <span>© 2025 Maison Ensemble</span>
                                    <span>Fait à la main au Maroc</span>
                                    <span>Livraison Mondiale</span>
                                </div>
                                <p className="text-xs text-gray-500 italic">
                                    "L'artisanat est l'âme du Maroc. Dans chaque fil tissé, un héritage se perpétue."
                                </p>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
