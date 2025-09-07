export default function MoroccanSectionHeader({ 
    title, 
    titleAr, 
    subtitle, 
    className = "" 
}) {
    return (
        <div className={`text-center mb-16 ${className}`}>
            {/* Arabic Title */}
            {titleAr && (
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-4 arabic-text">
                    {titleAr}
                </h1>
            )}
            
            {/* English Title */}
            {title && (
                <h2 className="text-3xl md:text-4xl font-bold text-caftan-600 mb-4 font-serif">
                    {title}
                </h2>
            )}
            
            {/* Decorative Line */}
            <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-1 bg-gradient-to-r from-caftan-500 to-royal-500 rounded-full"></div>
                <div className="mx-4 w-3 h-3 bg-gradient-to-r from-caftan-500 to-royal-500 rounded-full"></div>
                <div className="w-16 h-1 bg-gradient-to-r from-caftan-500 to-royal-500 rounded-full"></div>
            </div>
            
            {/* Subtitle */}
            {subtitle && (
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    {subtitle}
                </p>
            )}
            
            {/* Decorative Elements */}
            <div className="flex items-center justify-center mt-6 space-x-4">
                <div className="w-2 h-2 bg-caftan-400 rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-royal-400 rounded-full animate-pulse delay-200"></div>
                <div className="w-2 h-2 bg-caftan-400 rounded-full animate-pulse delay-500"></div>
            </div>
        </div>
    );
}
