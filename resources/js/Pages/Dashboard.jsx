import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold leading-tight text-gray-800 font-serif">
                        Welcome to Maison Ensemble
                    </h2>
                    <p className="text-amber-600 font-medium">Your Moroccan Caftan Collection</p>
                </div>
            }
        >
            <Head title="Dashboard - Maison Ensemble" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {/* Welcome Section */}
                    <div className="mb-8 overflow-hidden bg-white/80 backdrop-blur-sm shadow-xl rounded-2xl border border-white/20">
                        <div className="p-8 text-center">
                            <div className="w-20 h-20 bg-gradient-to-br from-amber-600 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"></path>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z"></path>
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Your Caftan Journey</h3>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Discover the elegance and beauty of authentic Moroccan caftans. From traditional designs to modern interpretations, 
                                find the perfect piece that celebrates the rich heritage of Moroccan craftsmanship.
                            </p>
                        </div>
                    </div>

                    {/* Quick Actions Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {/* Browse Caftans */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group">
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                </svg>
                            </div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-2">Browse Collection</h4>
                            <p className="text-gray-600 text-sm">Explore our curated selection of authentic Moroccan caftans</p>
                        </div>

                        {/* My Orders */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                                </svg>
                            </div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-2">My Orders</h4>
                            <p className="text-gray-600 text-sm">Track your orders and view purchase history</p>
                        </div>

                        {/* Wishlist */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group">
                            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                </svg>
                            </div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-2">Wishlist</h4>
                            <p className="text-gray-600 text-sm">Save your favorite caftans for later</p>
                        </div>

                        {/* Profile */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group">
                            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                </svg>
                            </div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-2">My Profile</h4>
                            <p className="text-gray-600 text-sm">Manage your account and preferences</p>
                        </div>
                    </div>

                    {/* Featured Section */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
                        <div className="bg-gradient-to-r from-amber-600 to-orange-600 px-8 py-6">
                            <h3 className="text-2xl font-bold text-white">About Our Caftans</h3>
                            <p className="text-amber-100 mt-2">Discover the art and tradition behind each piece</p>
                        </div>
                        
                        <div className="p-8">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div>
                                    <h4 className="text-xl font-semibold text-gray-900 mb-4">Traditional Craftsmanship</h4>
                                    <p className="text-gray-600 mb-4">
                                        Each caftan in our collection is meticulously crafted by skilled artisans who have inherited 
                                        generations of traditional Moroccan techniques. From hand-embroidered details to intricate 
                                        beadwork, every piece tells a story of cultural heritage and artistic excellence.
                                    </p>
                                    <ul className="space-y-2 text-gray-600">
                                        <li className="flex items-center">
                                            <div className="w-2 h-2 bg-amber-500 rounded-full mr-3"></div>
                                            Authentic Moroccan designs
                                        </li>
                                        <li className="flex items-center">
                                            <div className="w-2 h-2 bg-amber-500 rounded-full mr-3"></div>
                                            Premium fabrics and materials
                                        </li>
                                        <li className="flex items-center">
                                            <div className="w-2 h-2 bg-amber-500 rounded-full mr-3"></div>
                                            Hand-crafted embellishments
                                        </li>
                                    </ul>
                                </div>
                                
                                <div>
                                    <h4 className="text-xl font-semibold text-gray-900 mb-4">Modern Elegance</h4>
                                    <p className="text-gray-600 mb-4">
                                        While honoring traditional designs, our caftans are thoughtfully adapted for the modern woman. 
                                        Whether for special occasions, cultural celebrations, or elegant evening wear, each piece 
                                        combines timeless beauty with contemporary comfort.
                                    </p>
                                    <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-4 border border-amber-200">
                                        <p className="text-amber-800 font-medium">
                                            "A caftan is not just clothing—it's a celebration of Moroccan artistry and feminine elegance."
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
