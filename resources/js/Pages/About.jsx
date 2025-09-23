import { Head } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';

export default function About({ auth, company_story, artisans }) {
    return (
        <MainLayout auth={auth} title="About Us - Maison Ensemble">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Hero Section */}
                <div className="text-center mb-20">
                    <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 font-serif mb-6">
                        Our <span className="gold-text">Story</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                        Born from a passion for preserving the rich heritage of Moroccan fashion, Maison Ensemble bridges 
                        the gap between traditional craftsmanship and contemporary elegance.
                    </p>
                </div>

                {/* Company Story */}
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
                    <div className="space-y-6">
                        <div className="inline-block px-4 py-2 bg-gradient-to-r from-amber-100 to-orange-100 rounded-full">
                            <span className="text-sm font-medium text-amber-800 tracking-wide">Est. 2020</span>
                        </div>
                        <h2 className="text-4xl font-bold text-gray-900 font-serif">
                            {company_story?.title}
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            {company_story?.description}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                            <div className="text-center p-6 bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg">
                                <div className="text-3xl font-bold text-amber-600 mb-2">{company_story?.founded}</div>
                                <div className="text-sm text-gray-600 font-medium">Founded</div>
                            </div>
                            <div className="text-center p-6 bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg">
                                <div className="text-3xl font-bold text-amber-600 mb-2">50+</div>
                                <div className="text-sm text-gray-600 font-medium">Artisans</div>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="relative w-full h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                            <div 
                                className="absolute inset-0 bg-gradient-to-br from-amber-100 to-orange-100"
                                style={{
                                    backgroundImage: `linear-gradient(135deg, rgba(251, 191, 36, 0.1), rgba(249, 115, 22, 0.1))`
                                }}
                            >
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-8xl opacity-30">🏛️</div>
                                </div>
                                <div className="absolute bottom-6 left-6 right-6 text-gray-800">
                                    <h3 className="text-2xl font-bold mb-2">Fez, Morocco</h3>
                                    <p className="text-sm opacity-90">Our Heritage Home</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mission Statement */}
                <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 rounded-3xl p-12 text-white text-center mb-20">
                    <h3 className="text-3xl lg:text-4xl font-bold mb-6 font-serif">Our Mission</h3>
                    <p className="text-xl leading-relaxed max-w-4xl mx-auto opacity-95">
                        {company_story?.mission}
                    </p>
                </div>

                {/* Master Artisans */}
                <div className="mb-20">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 font-serif mb-4">
                            Master <span className="gold-text">Artisans</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Meet the skilled craftspeople who bring each caftan to life with their generations of expertise
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        {artisans?.map((artisan, index) => (
                            <div 
                                key={index}
                                className="group bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                            >
                                <div className="flex items-center space-x-6 mb-6">
                                    <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                                        <span className="text-2xl text-white">👨‍🎨</span>
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 font-serif group-hover:text-amber-600 transition-colors duration-300">
                                            {artisan.name}
                                        </h3>
                                        <p className="text-amber-600 font-medium">{artisan.specialty}</p>
                                        <p className="text-sm text-gray-600">{artisan.location}</p>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-600">Experience:</span>
                                        <span className="font-semibold text-gray-900">{artisan.experience}</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div 
                                            className="bg-gradient-to-r from-amber-400 to-orange-500 h-2 rounded-full transition-all duration-1000"
                                            style={{ width: '95%' }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Values */}
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: "🎨",
                            title: "Authentic Craftsmanship",
                            description: "Every piece is handcrafted using traditional techniques passed down through generations"
                        },
                        {
                            icon: "🌍",
                            title: "Cultural Heritage",
                            description: "We preserve and celebrate the rich cultural traditions of Moroccan fashion"
                        },
                        {
                            icon: "♻️",
                            title: "Sustainable Practices",
                            description: "Committed to ethical production and supporting local artisan communities"
                        }
                    ].map((value, index) => (
                        <div 
                            key={index}
                            className="group text-center p-8 bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                        >
                            <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                                {value.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 font-serif group-hover:text-amber-600 transition-colors duration-300">
                                {value.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {value.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </MainLayout>
    );
}
