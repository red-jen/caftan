import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';

const AutoZoomSection = ({ caftanImages = [] }) => {
    const containerRef = useRef(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isInView, setIsInView] = useState(false);

    // Framer Motion scroll hooks
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Smooth spring animations
    const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
    const scale = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 1.5]), springConfig);
    const rotate = useSpring(useTransform(scrollYProgress, [0, 1], [0, 360]), springConfig);
    const opacity = useSpring(useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]), springConfig);

    // Auto-scroll image rotation
    useEffect(() => {
        if (!isInView) return;

        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % caftanImages.length);
        }, 3000); // Change image every 3 seconds

        return () => clearInterval(interval);
    }, [isInView, caftanImages.length]);

    // Intersection Observer to detect when section is in view
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting);
            },
            { threshold: 0.3 }
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    // Animation variants for content
    const contentVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                staggerChildren: 0.2,
                ease: "easeOut"
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <section 
            ref={containerRef}
            className="relative h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-black to-amber-900"
        >
            {/* Background particles */}
            <div className="absolute inset-0">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-amber-400/30 rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.3, 0.8, 0.3],
                        }}
                        transition={{
                            duration: 2 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            <div className="sticky top-0 h-screen flex items-center justify-center">
                {/* Main Product Container */}
                <div className="relative flex items-center justify-center w-full h-full">
                    {/* Central Image with Auto-Zoom */}
                    <motion.div
                        className="relative"
                        style={{ scale, opacity }}
                    >
                        <motion.div
                            className="relative w-80 h-96 lg:w-96 lg:h-[500px] overflow-hidden rounded-3xl shadow-2xl"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Image with auto-rotation */}
                            <motion.img
                                key={currentImageIndex}
                                src={caftanImages[currentImageIndex] || '../storage/caftans/rouge.png'}
                                alt={`Caftan ${currentImageIndex + 1}`}
                                className="w-full h-full object-cover"
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.8, ease: "easeInOut" }}
                                style={{
                                    filter: 'brightness(1.1) contrast(1.2) saturate(1.1)'
                                }}
                            />
                            
                            {/* Overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                        </motion.div>

                        {/* Rotating decorative rings */}
                        <motion.div
                            className="absolute -inset-8 border-2 border-amber-400/40 rounded-3xl"
                            style={{ rotate }}
                        />
                        <motion.div
                            className="absolute -inset-12 border border-orange-300/20 rounded-3xl"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        />

                        {/* Image indicators */}
                        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
                            {caftanImages.map((_, index) => (
                                <motion.div
                                    key={index}
                                    className={`w-2 h-2 rounded-full cursor-pointer ${
                                        index === currentImageIndex 
                                            ? 'bg-amber-400' 
                                            : 'bg-gray-600'
                                    }`}
                                    whileHover={{ scale: 1.3 }}
                                    onClick={() => setCurrentImageIndex(index)}
                                    animate={{
                                        scale: index === currentImageIndex ? 1.2 : 1,
                                    }}
                                />
                            ))}
                        </div>
                    </motion.div>

                    {/* Left Content Panel */}
                    <motion.div
                        className="absolute left-8 lg:left-16 top-1/2 transform -translate-y-1/2 max-w-xs"
                        variants={contentVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                    >
                        <motion.div
                            className="bg-black/40 backdrop-blur-lg rounded-xl p-4 border border-amber-400/20 mb-4"
                            variants={itemVariants}
                            whileHover={{ scale: 1.01, borderColor: "rgba(251, 191, 36, 0.3)" }}
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <motion.div 
                                    className="w-2 h-2 bg-amber-400 rounded-full"
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                                <span className="text-amber-400 text-xs font-medium tracking-wider uppercase">
                                    Artisanat
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Broderies Précieuses</h3>
                            <p className="text-amber-100/70 text-xs leading-relaxed">
                                Motifs traditionnels brodés à la main avec fils d'or.
                            </p>
                        </motion.div>

                        <motion.div
                            className="bg-black/40 backdrop-blur-lg rounded-xl p-4 border border-orange-400/20"
                            variants={itemVariants}
                            whileHover={{ scale: 1.01, borderColor: "rgba(251, 146, 60, 0.3)" }}
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <motion.div 
                                    className="w-2 h-2 bg-orange-400 rounded-full"
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                                />
                                <span className="text-orange-400 text-xs font-medium tracking-wider uppercase">
                                    Matières
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Soies Nobles</h3>
                            <p className="text-orange-100/70 text-xs leading-relaxed">
                                Soies de Fès et satins duchesse importés du Maroc.
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* Right Content Panel */}
                    <motion.div
                        className="absolute right-8 lg:right-16 top-1/2 transform -translate-y-1/2 max-w-xs"
                        variants={contentVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                    >
                        <motion.div
                            className="bg-black/40 backdrop-blur-lg rounded-xl p-4 border border-red-400/20 mb-4"
                            variants={itemVariants}
                            whileHover={{ scale: 1.01, borderColor: "rgba(248, 113, 113, 0.3)" }}
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <motion.div 
                                    className="w-2 h-2 bg-red-400 rounded-full"
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                                />
                                <span className="text-red-400 text-xs font-medium tracking-wider uppercase">
                                    Finitions
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Perles Authentiques</h3>
                            <p className="text-red-100/70 text-xs leading-relaxed">
                                Perles de culture et ornements dorés sélectionnés avec soin.
                            </p>
                        </motion.div>

                        <motion.div
                            className="bg-black/40 backdrop-blur-lg rounded-xl p-4 border border-yellow-400/20"
                            variants={itemVariants}
                            whileHover={{ scale: 1.01, borderColor: "rgba(250, 204, 21, 0.3)" }}
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <motion.div 
                                    className="w-2 h-2 bg-yellow-400 rounded-full"
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
                                />
                                <span className="text-yellow-400 text-xs font-medium tracking-wider uppercase">
                                    Création
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Sur Mesure</h3>
                            <p className="text-yellow-100/70 text-xs leading-relaxed">
                                Créé selon vos mesures et préférences.
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* Top Header */}
                    <motion.div
                        className="absolute top-8 lg:top-16 left-1/2 transform -translate-x-1/2 text-center"
                        initial={{ opacity: 0, y: -50 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -50 }}
                        transition={{ duration: 1, delay: 0.3 }}
                    >
                        <div className="inline-flex items-center gap-4 mb-6">
                            <motion.div 
                                className="w-12 h-0.5 bg-amber-400"
                                initial={{ width: 0 }}
                                animate={isInView ? { width: 48 } : { width: 0 }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                            />
                            <span className="text-amber-400 text-sm tracking-[0.3em] uppercase font-medium">
                                Excellence Auto-Révélée
                            </span>
                            <motion.div 
                                className="w-12 h-0.5 bg-amber-400"
                                initial={{ width: 0 }}
                                animate={isInView ? { width: 48 } : { width: 0 }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                            />
                        </div>

                        <motion.h2
                            className="text-4xl lg:text-6xl font-bold text-white mb-4 leading-tight"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.8, delay: 0.7 }}
                        >
                            Découverte
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-red-400">
                                Interactive
                            </span>
                        </motion.h2>

                        <motion.p
                            className="text-xl text-amber-100 leading-relaxed max-w-2xl"
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                            transition={{ duration: 0.8, delay: 0.9 }}
                        >
                            Laissez-vous guider dans un voyage automatique à travers nos créations d'exception.
                        </motion.p>
                    </motion.div>

                    {/* Bottom Statistics */}
                    <motion.div
                        className="absolute bottom-8 lg:bottom-16 left-1/2 transform -translate-x-1/2"
                        initial={{ opacity: 0, y: 50 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                        transition={{ duration: 1, delay: 1.2 }}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                            {[
                                { number: "25+", label: "Années d'expertise", color: "amber" },
                                { number: "300+", label: "Heures par création", color: "orange" },
                                { number: "100%", label: "Fait à la main", color: "red" },
                                { number: "∞", label: "Possibilités", color: "yellow" }
                            ].map((stat, index) => (
                                <motion.div
                                    key={index}
                                    className="bg-black/40 backdrop-blur-sm rounded-xl p-4 border border-amber-400/20 text-center"
                                    whileHover={{ scale: 1.05 }}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                    transition={{ duration: 0.6, delay: 1.4 + index * 0.1 }}
                                >
                                    <motion.div
                                        className="text-3xl font-bold text-amber-400 mb-1"
                                        initial={{ scale: 0 }}
                                        animate={isInView ? { scale: 1 } : { scale: 0 }}
                                        transition={{ duration: 0.5, delay: 1.6 + index * 0.1 }}
                                    >
                                        {stat.number}
                                    </motion.div>
                                    <div className="text-sm text-amber-100 uppercase tracking-wider">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.6, delay: 1.8 }}
                        >
                            <Link
                                href={route('collection')}
                                className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white px-8 py-3 rounded-full font-semibold tracking-wide transition-all duration-500 hover:shadow-2xl hover:scale-105 group"
                            >
                                <span>Explorer la Collection Interactive</span>
                                <motion.svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    whileHover={{ x: 5 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </motion.svg>
                            </Link>
                        </motion.div>
                    </motion.div>

                    {/* Auto-scroll indicator */}
                    <motion.div
                        className="absolute bottom-8 left-8 flex flex-col items-center text-amber-400"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <span className="text-xs uppercase tracking-wider mb-4 transform -rotate-90 origin-center">
                            Auto-découverte
                        </span>
                        <motion.div
                            className="w-px h-16 bg-gradient-to-b from-amber-400 to-transparent"
                            animate={{ scaleY: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                        <motion.div
                            className="w-1 h-1 bg-amber-400 rounded-full mt-2"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AutoZoomSection;
