import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function AdminDashboard({ auth, stats, recent_users }) {
    return (
        <AdminLayout
            header={
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 font-serif">
                            Admin <span className="text-amber-600">Dashboard</span>
                        </h1>
                        <p className="text-gray-600 mt-1">
                            Welcome back, {auth.user.name}! Manage your Maison Ensemble store.
                        </p>
                    </div>
                </div>
            }
        >
            <Head title="Admin Dashboard - Maison Ensemble" />
            
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Stats Cards */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                                    <div className="w-6 h-6 bg-white rounded-full"></div>
                                </div>
                                <span className="text-sm text-gray-500 font-medium">Total Users</span>
                            </div>
                            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.total_users}</div>
                            <div className="text-sm text-gray-600">All registered users</div>
                        </div>

                        <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                                    <div className="w-6 h-6 bg-white rounded-full"></div>
                                </div>
                                <span className="text-sm text-gray-500 font-medium">Customers</span>
                            </div>
                            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.total_customers}</div>
                            <div className="text-sm text-gray-600">Active customers</div>
                        </div>

                        <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                                    <div className="w-6 h-6 bg-white rounded-full"></div>
                                </div>
                                <span className="text-sm text-gray-500 font-medium">Admins</span>
                            </div>
                            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.total_admins}</div>
                            <div className="text-sm text-gray-600">Admin users</div>
                        </div>

                        <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
                                    <div className="w-6 h-6 bg-white rounded-full"></div>
                                </div>
                                <span className="text-sm text-gray-500 font-medium">New This Week</span>
                            </div>
                            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.recent_registrations}</div>
                            <div className="text-sm text-gray-600">Recent signups</div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white rounded-3xl p-8 shadow-xl mb-12">
                        <h2 className="text-2xl font-bold text-gray-900 font-serif mb-6">Quick Actions</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            <Link
                                href={route('admin.users')}
                                className="group p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-200 hover:border-amber-300 transition-all duration-300 hover:scale-105"
                            >
                                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                    <div className="w-6 h-6 bg-white rounded-full"></div>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">Manage Users</h3>
                                <p className="text-gray-600">View and manage all users, update roles</p>
                            </Link>

                            <Link
                                href={route('admin.products.index')}
                                className="group p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 hover:border-blue-300 transition-all duration-300 hover:scale-105"
                            >
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                    <div className="w-6 h-6 bg-white rounded-full"></div>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">Manage Products</h3>
                                <p className="text-gray-600">Add, edit, and organize caftans</p>
                            </Link>

                            <div className="group p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-200 hover:border-green-300 transition-all duration-300 hover:scale-105 cursor-pointer">
                                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                    <div className="w-6 h-6 bg-white rounded-full"></div>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">View Analytics</h3>
                                <p className="text-gray-600">Sales reports and user analytics</p>
                            </div>
                        </div>
                    </div>

                    {/* Recent Users */}
                    <div className="bg-white rounded-3xl p-8 shadow-xl">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-gray-900 font-serif">Recent Users</h2>
                            <Link
                                href={route('admin.users')}
                                className="text-amber-600 hover:text-amber-700 font-medium transition-colors duration-300"
                            >
                                View All →
                            </Link>
                        </div>
                        
                        <div className="overflow-hidden">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-gray-200">
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">User</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Role</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Joined</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recent_users.map((user) => (
                                        <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200">
                                            <td className="py-4 px-4">
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
                                                        <span className="text-white font-semibold text-sm">
                                                            {user.name.charAt(0).toUpperCase()}
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <div className="font-medium text-gray-900">{user.name}</div>
                                                        <div className="text-sm text-gray-500">{user.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 px-4">
                                                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                                                    user.role === 'admin' 
                                                        ? 'bg-red-100 text-red-800' 
                                                        : 'bg-green-100 text-green-800'
                                                }`}>
                                                    {user.role === 'admin' ? 'Admin' : 'Customer'}
                                                </span>
                                            </td>
                                            <td className="py-4 px-4 text-sm text-gray-600">
                                                {new Date(user.created_at).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
