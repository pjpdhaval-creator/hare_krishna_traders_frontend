import React, { useState, useEffect } from 'react';
import { useUserAuth } from '../context/UserAuthContext';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import api, { IMG_URL } from '../utils/api';
import {
  Plus, Trash2, Edit, CheckCircle, Clock, Package,
  MessageSquare, LogOut, ShoppingCart, LayoutDashboard,
  Users, Settings, Search, ChevronRight, Filter,
  BarChart3, Box, AlertCircle, Eye, HardHat, Phone,
  ExternalLink, Menu, X, Bell, User as UserIcon,
  TrendingUp, ArrowUpRight, ArrowDownRight, MoreVertical
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminDashboard = () => {
  const { user, logout, loading: authLoading } = useUserAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Product Modal State
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({ name: '', description: '', price: '', numericPrice: '' });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchAllData();
    }
  }, [user]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      // Fetch Products
      try {
        const prodRes = await api.get('/products');
        setProducts(prodRes.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }

      // Fetch Orders
      try {
        const orderRes = await api.get('/orders/all');
        setOrders(orderRes.data);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }

      // Fetch Users
      try {
        const userRes = await api.get('/users');
        setUsers(userRes.data);
      } catch (err) {
        console.error("Error fetching users:", err);
      }

      // Fetch Inquiries
      try {
        const inqRes = await api.get('/inquiries');
        setInquiries(inqRes.data);
      } catch (err) {
        // Inquiry is optional, don't log as heavy error
        setInquiries([]);
      }

    } finally {
      setLoading(false);
    }
  };


  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append('name', productForm.name);
    formData.append('description', productForm.description);
    formData.append('price', productForm.price);
    formData.append('numericPrice', productForm.numericPrice);
    if (imageFile) formData.append('image', imageFile);

    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct._id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await api.post('/products', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      setShowProductModal(false);
      setEditingProduct(null);
      setProductForm({ name: '', description: '', price: '', numericPrice: '' });
      setImageFile(null);
      setImagePreview(null);
      fetchAllData();
    } catch (e) {
      console.error("Product save error:", e);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm('Delete this product permanently?')) {
      try {
        await api.delete(`/products/${id}`);
        fetchAllData();
      } catch (e) { }
    }
  };

  const [statusUpdateMessage, setStatusUpdateMessage] = useState('');

  const updateOrderStatus = async (id, status) => {
    // Optimistic Update
    const originalOrders = [...orders];
    setOrders(orders.map(o => o._id === id ? { ...o, orderStatus: status } : o));

    try {
      await api.put(`/orders/${id}/status`, { status });
      setStatusUpdateMessage('Order status updated successfully');
      setTimeout(() => setStatusUpdateMessage(''), 3000);
      // Re-fetch to ensure sync with server
      await fetchAllData();
    } catch (e) {
      console.error("Status update failed:", e);
      setOrders(originalOrders); // Rollback
      const msg = e.response?.status === 403
        ? "Access Denied: You do not have admin privileges"
        : "Failed to update status. Please try again.";
      alert(msg);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  if (authLoading) return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (!user || user.role !== 'admin') return <Navigate to="/login" />;

  const stats = [
    { label: 'Total Revenue', value: `₹${orders.reduce((acc, curr) => acc + (curr.totalAmount || 0), 0).toLocaleString()}`, icon: TrendingUp, color: 'bg-emerald-500' },
    { label: 'Total Orders', value: orders.length, icon: ShoppingCart, color: 'bg-blue-500' },
    { label: 'Products', value: products.length, icon: Box, color: 'bg-indigo-500' },
    { label: 'Active Users', value: users.length, icon: Users, color: 'bg-amber-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-[#1e293b] text-white transition-all duration-300 flex flex-col fixed h-screen z-50`}>
        <div className="p-6 flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
            <HardHat className="text-white w-6 h-6" />
          </div>
          {isSidebarOpen && <span className="font-bold text-xl tracking-tight uppercase italic text-primary">HK Traders</span>}
        </div>

        <nav className="flex-grow px-4 space-y-2 mt-8">
          {[
            { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
            { id: 'products', name: 'Products', icon: Box },
            { id: 'orders', name: 'Orders', icon: ShoppingCart },
            { id: 'users', name: 'Users', icon: Users },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center ${isSidebarOpen ? 'px-4' : 'justify-center'} py-3 rounded-xl transition-all ${activeTab === item.id ? 'bg-primary text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
            >
              <item.icon size={20} />
              {isSidebarOpen && <span className="ml-3 font-semibold text-sm">{item.name}</span>}
            </button>
          ))}

          <Link
            to="/"
            className={`flex items-center ${isSidebarOpen ? 'px-4' : 'justify-center'} py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all`}
          >
            <ExternalLink size={20} />
            {isSidebarOpen && <span className="ml-3 font-semibold text-sm">User Panel</span>}
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={() => { logout(); navigate('/login'); }}
            className={`w-full flex items-center ${isSidebarOpen ? 'px-4' : 'justify-center'} py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all`}
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="ml-3 font-semibold text-sm">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-grow transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Top Navbar */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="flex items-center space-x-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500">
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <h2 className="text-xl font-bold text-gray-800 capitalize">
              {activeTab === 'dashboard' ? 'Overview' : activeTab}
            </h2>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <Bell className="text-gray-400 p-2 hover:bg-gray-50 rounded-full cursor-pointer" size={38} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </div>
            <div className="flex items-center space-x-3 border-l pl-4 border-gray-100">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-gray-800 leading-none">{user?.name}</p>
                <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mt-1">Administrator</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-primary border border-gray-200">
                <UserIcon size={20} />
              </div>
            </div>
          </div>
        </header>

        <div className="p-8">
          {statusUpdateMessage && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="fixed bottom-10 right-10 bg-emerald-500 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest shadow-2xl z-50 flex items-center space-x-4 italic drop-shadow-xl"
            >
              <CheckCircle size={20} />
              <span>{statusUpdateMessage}</span>
            </motion.div>
          )}
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
                      <div className="flex justify-between items-start mb-4">
                        <div className={`p-3 rounded-xl ${stat.color} text-white`}>
                          <stat.icon size={24} />
                        </div>
                      </div>
                      <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
                      <h3 className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</h3>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Recent Orders */}
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                      <h3 className="font-bold text-gray-800">Recent Orders</h3>
                      <button onClick={() => setActiveTab('orders')} className="text-xs text-primary font-bold hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead className="bg-gray-50/50">
                          <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                            <th className="px-6 py-4">Customer</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Amount</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {orders.slice(0, 5).map((order) => (
                            <tr key={order._id} className="hover:bg-gray-50/50 transition-colors">
                              <td className="px-6 py-4">
                                <p className="text-sm font-semibold text-gray-800">{order.shippingAddress.fullName}</p>
                                <p className="text-[10px] text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</p>
                              </td>
                              <td className="px-6 py-4">
                                <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase ${order.orderStatus === 'Delivered' ? 'bg-emerald-100 text-emerald-600' :
                                  order.orderStatus === 'Pending' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'
                                  }`}>
                                  {order.orderStatus}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-right font-bold text-gray-800">₹{order.totalAmount.toLocaleString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Recent Inquiries or Stats */}
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                      <h3 className="font-bold text-gray-800">Latest Inquiries</h3>
                    </div>
                    <div className="space-y-4 p-6">
                      {inquiries.slice(0, 4).map((inquiry, i) => (
                        <div key={i} className="flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                          <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500">
                            <MessageSquare size={18} />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-gray-800">{inquiry.name}</p>
                            <p className="text-xs text-gray-500 line-clamp-1 italic">"{inquiry.message}"</p>
                            <p className="text-[9px] text-gray-300 font-bold uppercase mt-1">{new Date(inquiry.createdAt).toLocaleTimeString()}</p>
                          </div>
                        </div>
                      ))}
                      {inquiries.length === 0 && <p className="text-center text-gray-400 py-12 text-sm italic">No inquiries found</p>}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'products' && (
              <motion.div
                key="products"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h3 className="font-bold text-gray-800">Material Inventory</h3>
                    <button
                      onClick={() => { setEditingProduct(null); setProductForm({ name: '', description: '', price: '', numericPrice: '' }); setImagePreview(null); setShowProductModal(true); }}
                      className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all w-fit"
                    >
                      <Plus size={16} />
                      <span>Add Product</span>
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-gray-50/50 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        <tr>
                          <th className="px-6 py-5">Product Details</th>
                          <th className="px-6 py-5">Value</th>
                          <th className="px-6 py-5">Availability</th>
                          <th className="px-6 py-5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {products.map((p) => (
                          <tr key={p._id} className="hover:bg-gray-50/50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden border border-gray-200">
                                  <img
                                    src={p.image ? (p.image.startsWith('http') ? p.image : `${IMG_URL}${p.image}`) : 'https://placehold.co/100x100/f3f4f6/374151?text=Product'}
                                    alt=""
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="max-w-[200px]">
                                  <p className="text-sm font-bold text-gray-800 truncate">{p.name}</p>
                                  <p className="text-xs text-gray-400 truncate italic">{p.description}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <p className="text-sm font-bold text-gray-800">₹{(p.price || '0').toString().replace('₹', '')}</p>

                              <p className="text-[10px] text-gray-400">Calc: ₹{p.numericPrice}</p>
                            </td>
                            <td className="px-6 py-4">
                              <span className="flex items-center space-x-1.5 text-emerald-600">
                                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                                <span className="text-[10px] font-bold uppercase italic">In Stock</span>
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex justify-end space-x-2">
                                <button onClick={() => {
                                  setEditingProduct(p);
                                  setProductForm(p);
                                  const preview = p.image ? (p.image.startsWith('http') ? p.image : `${IMG_URL}${p.image}`) : null;
                                  setImagePreview(preview);
                                  setShowProductModal(true);
                                }} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit size={16} /></button>
                                <button onClick={() => deleteProduct(p._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'orders' && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-gray-50">
                    <h3 className="font-bold text-gray-800">Operational Log</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-gray-50/50 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        <tr>
                          <th className="px-6 py-5">Order ID</th>
                          <th className="px-6 py-5">Customer</th>
                          <th className="px-6 py-5">Financials</th>
                          <th className="px-6 py-5">Status</th>
                          <th className="px-6 py-5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {orders.map((o) => (
                          <tr key={o._id} className="group/row hover:bg-gray-50/80 transition-all duration-300 border-b border-gray-50/50 last:border-0">
                            <td className="px-6 py-5 text-[11px] font-mono font-bold text-gray-400 group-hover/row:text-primary transition-colors uppercase">#{o._id.slice(-8)}</td>
                            <td className="px-6 py-4">
                              <p className="text-sm font-bold text-gray-800">{o.shippingAddress.fullName}</p>
                              <p className="text-xs text-gray-400 italic">{o.shippingAddress.phone}</p>
                            </td>
                            <td className="px-6 py-4">
                              <p className="text-sm font-bold text-primary font-bold tracking-tight">₹{(o.totalAmount || 0).toLocaleString()}</p>
                              <p className="text-[9px] text-gray-300 font-bold uppercase">{o.paymentMethod}</p>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest italic flex items-center w-fit space-x-2 ${o.orderStatus === 'Pending' ? 'bg-amber-100 text-amber-600' :
                                o.orderStatus === 'Confirmed' ? 'bg-blue-100 text-blue-600' :
                                  o.orderStatus === 'Shipped' ? 'bg-purple-100 text-purple-600' :
                                    o.orderStatus === 'Delivered' ? 'bg-emerald-100 text-emerald-600' :
                                      o.orderStatus === 'Cancelled' ? 'bg-red-100 text-red-600' :
                                        'bg-gray-100 text-gray-600'
                                }`}>
                                <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${o.orderStatus === 'Pending' ? 'bg-amber-600' :
                                  o.orderStatus === 'Confirmed' ? 'bg-blue-600' :
                                    o.orderStatus === 'Shipped' ? 'bg-purple-600' :
                                      o.orderStatus === 'Delivered' ? 'bg-emerald-600' :
                                        o.orderStatus === 'Cancelled' ? 'bg-red-600' :
                                          'bg-gray-600'
                                  }`}></div>
                                <span>{o.orderStatus}</span>
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <select
                                className="text-[10px] font-bold uppercase tracking-widest bg-white text-gray-800 py-2.5 px-4 rounded-xl border border-gray-200 outline-none focus:ring-4 focus:ring-primary/10 transition-all cursor-pointer shadow-sm hover:border-primary/30"
                                value={o.orderStatus}
                                onChange={(e) => updateOrderStatus(o._id, e.target.value)}
                              >
                                {['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'].map(s => <option key={s} value={s}>{s}</option>)}
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'users' && (
              <motion.div
                key="users"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-gray-50">
                    <h3 className="font-bold text-gray-800">System Users</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-gray-50/50 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        <tr>
                          <th className="px-6 py-5">User</th>
                          <th className="px-6 py-5">Role</th>
                          <th className="px-6 py-5">Date Joined</th>
                          <th className="px-6 py-5 text-right">Security</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {users.map((u) => (
                          <tr key={u._id} className="hover:bg-gray-50/50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 border border-gray-200 font-bold uppercase">
                                  {u.name.charAt(0)}
                                </div>
                                <div>
                                  <p className="text-sm font-bold text-gray-800">{u.name}</p>
                                  <p className="text-xs text-gray-400 italic">{u.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${u.role === 'admin' ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-600'}`}>
                                {u.role}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-xs text-gray-500 font-bold">{new Date(u.createdAt).toLocaleDateString()}</td>
                            <td className="px-6 py-4 text-right">
                              <span className="text-[10px] text-emerald-500 font-bold uppercase italic flex items-center justify-end">
                                <CheckCircle size={12} className="mr-1" /> Verified
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Product Modal */}
      <AnimatePresence>
        {showProductModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProductModal(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-2xl p-8 shadow-2xl relative z-[101] overflow-hidden border border-slate-100"
            >
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 leading-tight">
                    {editingProduct ? 'Edit Material' : 'Add New Material'}
                  </h2>
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1 italic">Product Registry Update</p>
                </div>
                <button onClick={() => setShowProductModal(false)} className="p-2 hover:bg-gray-50 rounded-full transition-colors text-gray-400">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleProductSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Product Identity</label>
                    <input required type="text" className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-100 outline-none focus:ring-2 focus:ring-primary/20 font-bold italic text-gray-700" placeholder="e.g. Bamboo Support" value={productForm.name} onChange={e => setProductForm({ ...productForm, name: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Display Price (w/ Suffix)</label>
                    <input required type="text" className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-100 outline-none focus:ring-2 focus:ring-primary/20 font-bold italic text-gray-700" placeholder="e.g. ₹500/bag" value={productForm.price} onChange={e => setProductForm({ ...productForm, price: e.target.value })} />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Calculation Base Value (Numeric)</label>
                  <input required type="number" className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-100 outline-none focus:ring-2 focus:ring-primary/20 font-bold italic text-gray-700" placeholder="500" value={productForm.numericPrice} onChange={e => setProductForm({ ...productForm, numericPrice: e.target.value })} />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Visual Asset</label>
                  <div className="flex items-center gap-6">
                    <div className="w-24 h-24 rounded-2xl bg-gray-100 border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden">
                      {imagePreview ? (
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <Box size={24} className="text-gray-300" />
                      )}
                    </div>
                    <div className="flex-grow">
                      <input type="file" className="hidden" id="admin-product-img" onChange={handleImageChange} />
                      <label htmlFor="admin-product-img" className="px-6 py-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center cursor-pointer hover:bg-gray-100 transition-all font-bold italic text-gray-500 text-xs">
                        {imageFile ? imageFile.name : 'Choose high-res image...'}
                      </label>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Technical Specs</label>
                  <textarea required rows="4" className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-100 outline-none focus:ring-2 focus:ring-primary/20 font-bold italic text-gray-700 resize-none" placeholder="Provide material details..." value={productForm.description} onChange={e => setProductForm({ ...productForm, description: e.target.value })}></textarea>
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setShowProductModal(false)} className="flex-1 py-4 rounded-xl bg-gray-100 text-gray-500 font-bold uppercase tracking-widest text-[11px] hover:bg-gray-200 transition-all">Cancel</button>
                  <button type="submit" disabled={loading} className="flex-[2] py-4 rounded-xl bg-primary text-white font-bold uppercase tracking-widest text-[11px] shadow-xl shadow-primary/20 hover:-translate-y-0.5 transition-all">
                    {loading ? 'Processing...' : editingProduct ? 'Update Product' : 'Registry Entry'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
