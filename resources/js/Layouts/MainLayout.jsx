import { Head } from '@inertiajs/react';
import Navigation from '@/Components/Navigation';

export default function MainLayout({ auth = null, title, children, className = "" }) {
    return (
        <>
            <Head title={title || "QeftAN - Authentic Moroccan Caftans"} />
            <div className={`min-h-screen bg-white ${className}`}>

                <Navigation auth={auth} />
                
                <main className="relative z-10">
                    {children}
                </main>

                {/* Footer */}
                <footer className="relative z-10 max-w-7xl mx-auto px-6 py-12 text-center border-t border-gray-200">
                    <div className="flex items-center justify-center space-x-3 mb-4">
                        <div className="w-8 h-8 bg-gray-900 flex items-center justify-center">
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
        </>
    );
}
