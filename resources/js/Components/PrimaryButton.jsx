export default function PrimaryButton({
    className = '',
    disabled,
    children,
    variant = 'caftan',
    ...props
}) {
    const baseClasses = 'px-6 py-3 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl';
    
    const variants = {
        caftan: 'caftan-button',
        royal: 'royal-button',
        default: 'bg-gradient-to-r from-caftan-500 to-moroccan-500 text-white hover:from-caftan-600 hover:to-moroccan-600'
    };
    
    const variantClass = variants[variant] || variants.default;
    
    return (
        <button
            {...props}
            className={`${baseClasses} ${variantClass} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
            disabled={disabled}
        >
            {children}
        </button>
    );
}
