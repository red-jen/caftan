import { Head } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';

export default function Contact({ auth }) {
    return (
        <MainLayout auth={auth} title="Contact Us - Maison Ensemble">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold text-gray-900 font-serif mb-4">
                        Get In <span className="gold-text">Touch</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Contact Form */}
                    <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl">
                        <h2 className="text-3xl font-bold text-gray-900 font-serif mb-6">Send us a Message</h2>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                    <input 
                                        type="text" 
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                                        placeholder="Your first name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                    <input 
                                        type="text" 
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                                        placeholder="Your last name"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                <input 
                                    type="email" 
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                                    placeholder="your.email@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                                <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300">
                                    <option>General Inquiry</option>
                                    <option>Product Question</option>
                                    <option>Custom Order</option>
                                    <option>Wholesale</option>
                                    <option>Support</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea 
                                    rows={6}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                                    placeholder="Tell us how we can help you..."
                                ></textarea>
                            </div>
                            <button 
                                type="submit"
                                className="w-full px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Contact Information */}
                    <div className="space-y-8">
                        {/* Contact Details */}
                        <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl">
                            <h3 className="text-2xl font-bold text-gray-900 font-serif mb-6">Contact Information</h3>
                            <div className="space-y-6">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
                                        <span className="text-white text-lg">📍</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900">Address</h4>
                                        <p className="text-gray-600">Fez Medina, Morocco</p>
                                        <p className="text-gray-600">Traditional Crafts Quarter</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
                                        <span className="text-white text-lg">📞</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900">Phone</h4>
                                        <p className="text-gray-600">+212 6XX XXX XXX</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
                                        <span className="text-white text-lg">✉️</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900">Email</h4>
                                        <p className="text-gray-600">hello@maisonensemble.com</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
                                        <span className="text-white text-lg">⏰</span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900">Business Hours</h4>
                                        <p className="text-gray-600">Mon - Fri: 9:00 - 18:00</p>
                                        <p className="text-gray-600">Sat: 10:00 - 16:00</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* FAQ Quick Links */}
                        <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl">
                            <h3 className="text-2xl font-bold text-gray-900 font-serif mb-6">Quick Help</h3>
                            <div className="space-y-4">
                                {[
                                    "How to measure for a perfect fit?",
                                    "What are your shipping options?",
                                    "Can I customize a design?",
                                    "What payment methods do you accept?",
                                    "How do I care for my caftan?"
                                ].map((question, index) => (
                                    <div key={index} className="flex items-center space-x-3 text-gray-700 hover:text-amber-600 cursor-pointer transition-colors duration-300">
                                        <span className="text-amber-500">❓</span>
                                        <span className="hover:underline">{question}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 rounded-3xl p-8 text-white text-center">
                            <h3 className="text-2xl font-bold mb-4 font-serif">Follow Us</h3>
                            <p className="mb-6 opacity-90">Stay updated with our latest collections and Moroccan fashion insights</p>
                            <div className="flex justify-center space-x-4">
                                {['📘', '📷', '🐦', '📍'].map((icon, index) => (
                                    <div key={index} className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 cursor-pointer hover:scale-110">
                                        <span className="text-xl">{icon}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
