import { useState, useRef, useEffect } from 'react';
import { Link, router } from '@inertiajs/react';
import { Transition } from '@headlessui/react';

export default function PrimaryNavigation({ auth }) {
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);
    const [showUserDropdown, setShowUserDropdown] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const dropdownRef = useRef(null);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowUserDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = () => {
        window.location.href = '/logout';
    };

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${
            isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">Q</span>
                            </div>
                            <span className={`text-2xl font-bold font-serif transition-colors duration-300 ${
                                isScrolled ? 'text-gray-900' : 'text-white'
                            }`}>
                                QeftAN
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex lg:items-center lg:space-x-8">
                        <NavLink href="/" active={route().current('home')} isScrolled={isScrolled}>
                            Home
                        </NavLink>
                        <NavLink href="/products" active={route().current('products.*')} isScrolled={isScrolled}>
                            Collection
                        </NavLink>
                        <NavLink href="/about" active={route().current('about')} isScrolled={isScrolled}>
                            About
                        </NavLink>
                        <NavLink href="/contact" active={route().current('contact')} isScrolled={isScrolled}>
                            Contact
                        </NavLink>

                        {/* Authentication */}
                        {auth.user ? (
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    onClick={() => setShowUserDropdown(!showUserDropdown)}
                                    className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                                        isScrolled 
                                            ? 'text-gray-700 hover:bg-gray-100' 
                                            : 'text-white hover:bg-white/10'
                                    }`}
                                >
                                    <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
                                        <span className="text-white text-sm font-semibold">
                                            {auth.user.name.charAt(0).toUpperCase()}
                                        </span>
                                    </div>
                                    <span className="font-medium">{auth.user.name}</span>
                                    <svg className={`w-4 h-4 transition-transform duration-300 ${showUserDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                <Transition
                                    show={showUserDropdown}
                                    enter="transition ease-out duration-200"
                                    enterFrom="transform opacity-0 scale-95"
                                    enterTo="transform opacity-100 scale-100"
                                    leave="transition ease-in duration-75"
                                    leaveFrom="transform opacity-100 scale-100"
                                    leaveTo="transform opacity-0 scale-95"
                                >
                                    <div className="absolute right-0 mt-2 w-56 rounded-xl shadow-lg bg-white ring-1 ring-black/5">
                                        <div className="p-2">
                                            <div className="px-4 py-3 border-b border-gray-100">
                                                <p className="text-sm font-medium text-gray-900">{auth.user.name}</p>
                                                <p className="text-sm text-gray-500">{auth.user.email}</p>
                                            </div>
                                            
                                            <div className="py-2">
                                                {auth.user.role === 'admin' ? (
                                                    <>
                                                        <DropdownLink href="/admin/panel">
                                                            <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                                            </svg>
                                                            Admin Panel
                                                        </DropdownLink>
                                                        <DropdownLink href="/admin/products">
                                                            <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                                            </svg>
                                                            Manage Products
                                                        </DropdownLink>
                                                    </>
                                                ) : (
                                                    <>
                                                        <DropdownLink href="/account">
                                                            <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                            </svg>
                                                            My Account
                                                        </DropdownLink>
                                                        <DropdownLink href="/account/orders">
                                                            <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                                            </svg>
                                                            My Orders
                                                        </DropdownLink>
                                                        <DropdownLink href="/account/wishlist">
                                                            <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                                            </svg>
                                                            Wishlist
                                                        </DropdownLink>
                                                    </>
                                                )}
                                                
                                                <DropdownLink href="/profile">
                                                    <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    </svg>
                                                    Settings
                                                </DropdownLink>
                                                
                                                <div className="border-t border-gray-100 my-2"></div>
                                                
                                                <button
                                                    onClick={handleLogout}
                                                    className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-300"
                                                >
                                                    <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                                    </svg>
                                                    Sign Out
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </Transition>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link
                                    href="/login"
                                    className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                                        isScrolled 
                                            ? 'text-gray-700 hover:text-amber-600' 
                                            : 'text-white hover:text-amber-200'
                                    }`}
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href="/register"
                                    className="px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-full font-medium hover:from-amber-600 hover:to-orange-
                                >
                                    Get Started
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="lg:hidden flex items-center">
                        <button
                            onClick={() => setShowingNavigationDropdown(!showingNavigationDropdown)}
                            className={`p-2 rounded-lg transition-colors duration-300 ${
                                isScrolled 
                                    ? 'text-gray-700 hover:bg-gray-100' 
                                    : 'text-white hover:bg-white/10'
                            }`}
                        >
                            <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                <path
                                    className={!showingNavigationDropdown ? 'inline-flex' : 'hidden'}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                                <path
                                    className={showingNavigationDropdown ? 'inline-flex' : 'hidden'}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            <div className={`lg:hidden ${showingNavigationDropdown ? 'block' : 'hidden'}`}>
                <div className="pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md border-t border-gray-200">
                    <ResponsiveNavLink href="/" active={route().current('home')}>
                        Home
                    </ResponsiveNavLink>
                    <ResponsiveNavLink href="/products" active={route().current('products.*')}>
                        Collection
                    </ResponsiveNavLink>
                    <ResponsiveNavLink href="/about" active={route().current('about')}>
                        About
                    </ResponsiveNavLink>
                    <ResponsiveNavLink href="/contact" active={route().current('contact')}>
                        Contact
                    </ResponsiveNavLink>

                    {auth.user ? (
                        <div className="pt-4 pb-1 border-t border-gray-200">
                            <div className="px-4">
                                <div className="font-medium text-base text-gray-800">{auth.user.name}</div>
                                <div className="font-medium text-sm text-gray-500">{auth.user.email}</div>
                            </div>
                            <div className="mt-3 space-y-1">
                                {auth.user.role === 'admin' ? (
                                    <>
                                        <ResponsiveNavLink href="/admin/panel">Admin Panel</ResponsiveNavLink>
                                        <ResponsiveNavLink href="/admin/products">Manage Products</ResponsiveNavLink>
                                    </>
                                ) : (
                                    <>
                                        <ResponsiveNavLink href="/account">My Account</ResponsiveNavLink>
                                        <ResponsiveNavLink href="/account/orders">My Orders</ResponsiveNavLink>
                                        <ResponsiveNavLink href="/account/wishlist">Wishlist</ResponsiveNavLink>
                                    </>
                                )}
                                <ResponsiveNavLink href="/profile">Profile Settings</ResponsiveNavLink>
                                <button
                                    onClick={handleLogout}
                                    className="block w-full text-left px-4 py-2 text-base font-medium text-red-600 hover:text-red-800 hover:bg-red-50 focus:outline-none focus:text-red-800 focus:bg-red-50 transition duration-150 ease-in-out"
                                >
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="pt-4 pb-1 border-t border-gray-200 space-y-1">
                            <ResponsiveNavLink href="/login">Sign In</ResponsiveNavLink>
                            <ResponsiveNavLink href="/register">Get Started</ResponsiveNavLink>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}

function NavLink({ href, active, children, isScrolled }) {
    return (
        <Link
            href={href}
            className={`px-3 py-2 rounded-lg font-medium transition-all duration-300 ${
                active
                    ? 'text-amber-600 bg-amber-50'
                    : isScrolled
                    ? 'text-gray-700 hover:text-amber-600 hover:bg-amber-50'
                    : 'text-white hover:text-amber-200 hover:bg-white/10'
            }`}
        >
            {children}
        </Link>
    );
}

function DropdownLink({ href, children }) {
    return (
        <Link
            href={href}
            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors duration-300"
        >
            {children}
        </Link>
    );
}

function ResponsiveNavLink({ href, active, children }) {
    return (
        <Link
            href={href}
            className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium transition-all duration-300 ${
                active
                    ? 'bg-amber-50 border-amber-400 text-amber-700 focus:outline-none focus:text-amber-800 focus:bg-amber-100 focus:border-amber-700'
                    : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-gray-300 focus:outline-none focus:text-gray-800 focus:bg-gray-50 focus:border-gray-300'
            }`}
        >
            {children}
        </Link>
    );
}
