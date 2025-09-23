import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Floating Orbs */}
            <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-amber-200 to-orange-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-br from-orange-200 to-red-300 rounded-full blur-3xl opacity-20 animate-pulse delay-1000"></div>
            <div className="absolute top-1/3 right-10 w-24 h-24 bg-gradient-to-br from-yellow-200 to-amber-300 rounded-full blur-2xl opacity-30 animate-pulse delay-500"></div>
            
            <div className="relative max-w-md w-full space-y-8 z-10">
                {/* Logo Section */}
                <div className="text-center">
                    <Link href="/" className="inline-block group">
                        <div className="mx-auto h-24 w-24 bg-gradient-to-br from-amber-600 via-orange-600 to-red-600 rounded-full flex items-center justify-center shadow-2xl group-hover:shadow-3xl transition-all duration-300 group-hover:scale-105 border-4 border-white/20">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-inner">
                                <img 
                                    src="/storage/logo/maison.png" 
                                    alt="Maison Ensemble Logo" 
                                    className="w-12 h-12 object-contain"
                                />
                            </div>
                        </div>
                    </Link>
                    <h1 className="mt-6 text-4xl font-bold text-gray-900 font-serif tracking-wide">
                        Maison Ensemble
                    </h1>
                    <p className="mt-3 text-sm text-gray-600 font-medium tracking-wide">
                        Authentic Moroccan Caftans
                    </p>
                    <div className="mt-2 w-16 h-0.5 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto rounded-full"></div>
                </div>

                {/* Auth Form Container */}
                <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/30 p-8 relative">
                    {/* Decorative Border */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-red-500/10 p-0.5">
                        <div className="w-full h-full bg-white/90 rounded-3xl"></div>
                    </div>
                    
                    {/* Content */}
                    <div className="relative">
                        {children}
                    </div>
                </div>
                
                {/* Decorative Footer */}
                <div className="text-center">
                    <p className="text-sm text-gray-500 font-medium">
                        Experience the elegance of traditional Moroccan fashion
                    </p>
                    <div className="mt-3 flex items-center justify-center space-x-2">
                        <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                        <div className="w-1 h-1 bg-orange-400 rounded-full"></div>
                        <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
