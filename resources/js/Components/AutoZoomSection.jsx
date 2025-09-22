import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AutoZoomSection = ({ caftanImages }) => {
    const [selectedImage, setSelectedImage] = useState(0);
    const [hoveredDetail, setHoveredDetail] = useState(null);
    const containerRef = useRef(null);

    // Luxury details to showcase
    const luxuryFeatures = [
        {
            id: 1,
            name: "Broderies Dorées",
            description: "Fils d'or 24 carats tissés à la main par nos maîtres artisans de Fès",
            icon: "✨",
            position: { top: "20%", right: "5%" }
        },
        {
            id: 2,
            name: "Soie Naturelle Premium",
            description: "Soie de Fès sélectionnée pour sa brillance et sa douceur exceptionnelles",
            icon: "🧵",
            position: { top: "45%", left: "8%" }
        },
        {
            id: 3,
            name: "Perles d'Eau Douce",
            description: "Perles authentiques sélectionnées individuellement pour leur éclat",
            icon: "💎",
            position: { top: "65%", right: "10%" }
        },
        {
            id: 4,
            name: "Finitions Artisanales",
            description: "Coutures invisibles réalisées par nos maîtres couturiers",
            icon: "👑",
            position: { bottom: "15%", left: "12%" }
        }
    ];

    // Auto-rotate images
    useEffect(() => {
        const interval = setInterval(() => {
            setSelectedImage(prev => (prev + 1) % caftanImages.length);
        }, 6000);
        return () => clearInterval(interval);
    }, [caftanImages.length]);

    return (
        <section className="relative py-20 sm:py-32 lg:py-40 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 overflow-hidden">
            {/* Authentic Moroccan Pattern Background */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Hand-drawn style patterns */}
                <svg className="absolute top-0 left-0 w-full h-full opacity-5" viewBox="0 0 400 400">
                    <defs>
                        <pattern id="moroccanPattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                            <path d="M40,10 L60,30 L40,50 L20,30 Z M10,40 L30,60 L50,40 L30,20 Z" 
                                  fill="none" stroke="#d97706" strokeWidth="0.5" opacity="0.6"/>
                            <circle cx="40" cy="40" r="3" fill="#f59e0b" opacity="0.4"/>
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#moroccanPattern)"/>
                </svg>
                
                {/* Organic light spots - not perfect circles */}
                <div className="absolute top-1/4 right-1/3 w-96 h-64 bg-gradient-to-br from-amber-200/15 to-orange-300/10 rounded-full blur-3xl transform rotate-12 animate-pulse"></div>
                <div className="absolute bottom-1/4 left-1/4 w-80 h-96 bg-gradient-to-tr from-red-200/10 to-pink-300/8 rounded-full blur-3xl transform -rotate-12 animate-pulse delay-1000"></div>
                
                {/* Scattered traditional elements */}
                <div className="absolute top-16 left-16 w-2 h-2 bg-amber-400/40 rounded-full transform rotate-45"></div>
                <div className="absolute top-32 right-24 w-1 h-4 bg-orange-400/30"></div>
                <div className="absolute bottom-32 left-32 w-3 h-1 bg-red-400/35"></div>
                <div className="absolute bottom-16 right-16 w-2 h-2 bg-amber-400/40 rounded-sm transform rotate-12"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Authentic Moroccan Header */}
                <motion.div 
                    className="text-center mb-16 lg:mb-20"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                    {/* Traditional Moroccan calligraphy inspired divider */}
                    <div className="flex items-center justify-center mb-8">
                        <svg width="200" height="40" viewBox="0 0 200 40" className="text-amber-600">
                            <path d="M10,20 Q25,10 40,20 T70,20 Q85,30 100,20 Q115,10 130,20 T160,20 Q175,30 190,20" 
                                  fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.7"/>
                            <circle cx="100" cy="20" r="4" fill="currentColor" opacity="0.8"/>
                            <circle cx="50" cy="20" r="2" fill="currentColor" opacity="0.6"/>
                            <circle cx="150" cy="20" r="2" fill="currentColor" opacity="0.6"/>
                        </svg>
                    </div>
                    
                    <motion.h2 
                        className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                    >
                        <span className="block text-2xl sm:text-3xl lg:text-4xl font-light text-gray-600 mb-2">
                            تراث مغربي أصيل
                        </span>
                        Caftan Authentique
                        <span className="block text-xl sm:text-2xl lg:text-3xl font-light text-amber-600 mt-2 italic">
                            de Fès el Bali
                        </span>
                    </motion.h2>
                    
                    <motion.p 
                        className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed italic"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.6 }}
                    >
                        "Dans chaque fil tissé, l'âme de nos ancêtres. Dans chaque perle cousue, 
                        la patience de nos artisans. Voici l'art véritable du caftan marocain."
                    </motion.p>
                </motion.div>

                {/* Authentic Showcase Layout */}
                <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-start">
                    {/* Artisan Story Section */}
                    <motion.div 
                        className="lg:order-1 space-y-8"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.4 }}
                    >
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-amber-200/30 shadow-lg">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <span className="text-2xl">👑</span>
                                Maître Artisan
                            </h3>
                            <div className="text-sm text-gray-600 space-y-2">
                                <p><strong>Lalla Fatima</strong></p>
                                <p>35 ans d'expérience</p>
                                <p>Spécialiste broderie Fassi</p>
                                <p className="italic">"Chaque caftan porte mon âme"</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {luxuryFeatures.slice(0, 2).map((feature, index) => (
                                <motion.div
                                    key={feature.id}
                                    className="bg-white/50 backdrop-blur-sm rounded-xl p-4 border border-amber-200/20"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.8 + index * 0.2, duration: 0.6 }}
                                >
                                    <div className="flex items-start gap-3">
                                        <span className="text-xl">{feature.icon}</span>
                                        <div>
                                            <h4 className="font-medium text-gray-900 text-sm">{feature.name}</h4>
                                            <p className="text-xs text-gray-600 leading-relaxed">{feature.description}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Main Product Display - Authentic Style */}
                    <motion.div 
                        className="lg:order-2 relative"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 0.2 }}
                    >
                        <div className="relative max-w-md mx-auto">
                            {/* Handmade frame effect */}
                            <div className="absolute -inset-3 bg-gradient-to-br from-amber-300/20 to-orange-400/20 rounded-3xl transform rotate-1"></div>
                            <div className="absolute -inset-2 bg-gradient-to-br from-white/60 to-amber-100/40 rounded-3xl transform -rotate-1"></div>
                            
                            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-xl">
                                <motion.img 
                                    key={selectedImage}
                                    src={caftanImages[selectedImage]}
                                    alt="Caftan Authentique du Maroc"
                                    className="w-full h-full object-cover"
                                    initial={{ opacity: 0, scale: 1.05 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.8 }}
                                />
                                
                                {/* Authentic vignette */}
                                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 via-transparent to-transparent"></div>
                                
                                {/* Hand-drawn style corners */}
                                <svg className="absolute top-2 left-2 w-8 h-8 text-amber-600" viewBox="0 0 32 32">
                                    <path d="M2,2 Q8,2 8,8 M2,2 Q2,8 8,8" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
                                </svg>
                                <svg className="absolute top-2 right-2 w-8 h-8 text-amber-600" viewBox="0 0 32 32">
                                    <path d="M30,2 Q24,2 24,8 M30,2 Q30,8 24,8" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
                                </svg>
                                <svg className="absolute bottom-2 left-2 w-8 h-8 text-amber-600" viewBox="0 0 32 32">
                                    <path d="M2,30 Q8,30 8,24 M2,30 Q2,24 8,24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
                                </svg>
                                <svg className="absolute bottom-2 right-2 w-8 h-8 text-amber-600" viewBox="0 0 32 32">
                                    <path d="M30,30 Q24,30 24,24 M30,30 Q30,24 24,24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
                                </svg>
                            </div>

                            {/* Organic image selection */}
                            <div className="flex justify-center gap-3 mt-6">
                                {caftanImages.slice(0, 4).map((_, index) => (
                                    <motion.button
                                        key={index}
                                        onClick={() => setSelectedImage(index)}
                                        className={`relative w-12 h-16 rounded-lg overflow-hidden transition-all duration-300 ${
                                            selectedImage === index 
                                                ? 'ring-2 ring-amber-400 shadow-md transform -rotate-1' 
                                                : 'opacity-60 hover:opacity-100 hover:transform hover:rotate-1'
                                        }`}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <img 
                                            src={caftanImages[index]}
                                            alt={`Caftan ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </motion.button>
                                ))}
                            </div>

                            {/* Artisan signature */}
                            <div className="text-center mt-4">
                                <p className="text-sm text-gray-500 italic">Création signée Lalla Fatima</p>
                                <svg width="60" height="20" viewBox="0 0 60 20" className="mx-auto mt-1">
                                    <path d="M5,15 Q15,5 25,15 Q35,5 45,15 Q55,10 55,15" 
                                          fill="none" stroke="#d97706" strokeWidth="1" opacity="0.4"/>
                                </svg>
                            </div>
                        </div>
                    </motion.div>

                    {/* Heritage & Craft Story Section */}
                    <motion.div 
                        className="lg:order-3 space-y-8"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.6 }}
                    >
                        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 border border-orange-200/30 shadow-lg transform rotate-1">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <span className="text-2xl">🧵</span>
                                Savoir-Faire
                            </h3>
                            <div className="text-sm text-gray-700 space-y-3">
                                <div className="flex justify-between">
                                    <span>Temps de création:</span>
                                    <span className="font-medium">3-4 semaines</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Points de broderie:</span>
                                    <span className="font-medium">~15,000</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Fil d'or véritable:</span>
                                    <span className="font-medium">24 carats</span>
                                </div>
                                <p className="text-xs italic text-gray-600 mt-3 border-t pt-3">
                                    "Transmis de mère en fille depuis 8 générations dans notre atelier de la médina de Fès"
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {luxuryFeatures.slice(2).map((feature, index) => (
                                <motion.div
                                    key={feature.id}
                                    className="bg-white/30 backdrop-blur-sm rounded-xl p-4 border border-red-200/20 transform hover:scale-105 transition-all duration-300"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1 + index * 0.2, duration: 0.6 }}
                                    style={{ transform: `rotate(${index % 2 === 0 ? '-0.5deg' : '0.5deg'})` }}
                                >
                                    <div className="flex items-start gap-3">
                                        <span className="text-xl">{feature.icon}</span>
                                        <div>
                                            <h4 className="font-medium text-gray-900 text-sm">{feature.name}</h4>
                                            <p className="text-xs text-gray-600 leading-relaxed">{feature.description}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Authenticity Certificate */}
                        <motion.div 
                            className="bg-gradient-to-br from-amber-50 to-orange-100 rounded-xl p-5 border border-amber-300/50 shadow-sm"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.5, duration: 0.6 }}
                        >
                            <div className="text-center">
                                <div className="w-12 h-12 bg-amber-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                                    <span className="text-white text-lg">✓</span>
                                </div>
                                <h4 className="font-bold text-gray-900 text-sm mb-2">Certificat d'Authenticité</h4>
                                <p className="text-xs text-gray-600 italic">
                                    Pièce unique réalisée selon les traditions ancestrales de l'artisanat marocain
                                </p>
                                <div className="mt-3 pt-2 border-t border-amber-300/30">
                                    <p className="text-xs text-amber-700 font-medium">N° 2024-FEZ-001</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Authentic Testimonial */}
                <motion.div 
                    className="mt-20 text-center max-w-4xl mx-auto"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.8 }}
                >
                    <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 border border-amber-200/30 shadow-lg transform -rotate-1">
                        <blockquote className="text-lg sm:text-xl text-gray-700 italic leading-relaxed mb-4">
                            "Ce n'est pas seulement un vêtement, c'est un héritage. Quand je porte ce caftan, 
                            je sens la fierté de mes ancêtres et la beauté intemporelle de notre culture."
                        </blockquote>
                        <div className="flex items-center justify-center gap-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                                <span className="text-white font-bold">A</span>
                            </div>
                            <div className="text-left">
                                <p className="font-semibold text-gray-900">Aicha B.</p>
                                <p className="text-sm text-gray-600">Casablanca, cliente fidèle</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default AutoZoomSection;
