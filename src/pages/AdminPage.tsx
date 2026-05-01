import { useState, useEffect } from 'react';
import {
  Shield,
  Lock,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Save,
  X,
  Settings,
  Package,
  MessageCircle,
  AlertCircle,
  CheckCircle2,
  ClipboardList,
} from 'lucide-react';
import { useProductStore } from '../store/productStore';
import { Shoe, ShoeCategory, Gender } from '../types';
import { formatCurrency } from '../utils/helpers';
import toast from 'react-hot-toast';

const ADMIN_PASSWORD = 'admin123';

const defaultShoe: Omit<Shoe, 'id'> = {
  name: '',
  brand: '',
  description: '',
  price: 0,
  image: '/images/men-sneaker-1.jpg',
  sizes: [39, 40, 41, 42, 43, 44],
  category: 'Sneakers',
  gender: 'Men',
  featured: false,
  inStock: true,
};

const availableImages = [
  { label: "Men's Sneaker (White)", value: '/images/men-sneaker-1.jpg' },
  { label: "Men's Sneaker (Colorful)", value: '/images/men-sneaker-2.jpg' },
  { label: "Men's Loafer", value: '/images/men-loafer.jpg' },
  { label: "Men's Boot", value: '/images/men-boot.jpg' },
  { label: "Women's Sneaker", value: '/images/women-sneaker.jpg' },
  { label: "Women's Heel", value: '/images/women-heel.jpg' },
  { label: "Women's Boot", value: '/images/women-boot.jpg' },
  { label: 'Sandals', value: '/images/sandals.jpg' },
];

const allSizes = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46];
const categories: ShoeCategory[] = ['Sneakers', 'Heels', 'Loafers', 'Boots', 'Sandals'];
const genders: Gender[] = ['Men', 'Women', 'Unisex'];

type Tab = 'products' | 'orders' | 'settings';

export default function AdminPage() {
  const {
    shoes,
    config,
    orders,
    adminAuthenticated,
    setAdminAuth,
    addShoe,
    updateShoe,
    deleteShoe,
    updateConfig,
    initializeData,
  } = useProductStore();

  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('products');
  const [editingShoe, setEditingShoe] = useState<Shoe | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<Omit<Shoe, 'id'>>(defaultShoe);
  const [whatsappNumber, setWhatsappNumber] = useState(config.whatsappNumber);
  const [paystackKey, setPaystackKey] = useState(config.paystackPublicKey);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    initializeData();
  }, [initializeData]);

  useEffect(() => {
    setWhatsappNumber(config.whatsappNumber);
    setPaystackKey(config.paystackPublicKey);
  }, [config]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAdminAuth(true);
      toast.success('Welcome to Admin Panel');
    } else {
      toast.error('Incorrect password');
    }
    setPassword('');
  };

  const handleLogout = () => {
    setAdminAuth(false);
    toast('Logged out', { icon: '👋' });
  };

  const startEditing = (shoe: Shoe) => {
    setEditingShoe(shoe);
    setFormData({
      name: shoe.name,
      brand: shoe.brand,
      description: shoe.description,
      price: shoe.price,
      image: shoe.image,
      sizes: [...shoe.sizes],
      category: shoe.category,
      gender: shoe.gender,
      featured: shoe.featured,
      inStock: shoe.inStock,
    });
    setIsCreating(false);
  };

  const startCreating = () => {
    setEditingShoe(null);
    setFormData({ ...defaultShoe });
    setIsCreating(true);
  };

  const cancelEdit = () => {
    setEditingShoe(null);
    setIsCreating(false);
    setFormData(defaultShoe);
  };

  const handleSave = () => {
    if (!formData.name.trim() || !formData.brand.trim() || formData.price <= 0) {
      toast.error('Please fill in name, brand, and price');
      return;
    }

    if (isCreating) {
      const id = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString(36);
      addShoe({ id, ...formData });
      toast.success('Product added!');
    } else if (editingShoe) {
      updateShoe(editingShoe.id, formData);
      toast.success('Product updated!');
    }
    cancelEdit();
  };

  const handleDelete = (id: string) => {
    deleteShoe(id);
    setDeleteConfirm(null);
    toast.success('Product deleted');
  };

  const handleSaveConfig = () => {
    updateConfig({
      whatsappNumber: whatsappNumber.trim(),
      paystackPublicKey: paystackKey.trim(),
    });
    toast.success('Settings saved!');
  };

  const toggleSize = (size: number) => {
    setFormData((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size].sort((a, b) => a - b),
    }));
  };

  // Login Gate
  if (!adminAuthenticated) {
    return (
      <div className="pt-20 lg:pt-24 min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-amber-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Access</h1>
            <p className="text-gray-500 text-sm mt-1">
              Enter password to access the admin panel
            </p>
          </div>

          <form
            onSubmit={handleLogin}
            className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm"
          >
            <div className="relative mb-4">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400"
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-amber-600 transition-all"
            >
              Login
            </button>
            <p className="text-xs text-gray-400 text-center mt-4">
              Default password: admin123
            </p>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 lg:pt-24 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-3">
              <Shield className="w-8 h-8 text-amber-500" />
              Admin Panel
            </h1>
            <p className="text-gray-500 mt-1 text-sm">
              Manage products, orders, and store settings
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white p-1.5 rounded-2xl border border-gray-100 shadow-sm mb-8 w-fit">
          {(
            [
              { id: 'products' as Tab, label: 'Products', icon: Package },
              { id: 'orders' as Tab, label: 'Orders', icon: ClipboardList },
              { id: 'settings' as Tab, label: 'Settings', icon: Settings },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                cancelEdit();
              }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-gray-900 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            {/* Product Form */}
            {(isCreating || editingShoe) && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm mb-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-gray-900">
                    {isCreating ? '➕ Add New Product' : `✏️ Edit: ${editingShoe?.name}`}
                  </h2>
                  <button
                    onClick={cancelEdit}
                    className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Product Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, name: e.target.value }))
                      }
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400"
                      placeholder="e.g. Nike Air Max 90"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Brand *
                    </label>
                    <input
                      type="text"
                      value={formData.brand}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, brand: e.target.value }))
                      }
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400"
                      placeholder="e.g. Nike"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Price (₦) *
                    </label>
                    <input
                      type="number"
                      value={formData.price || ''}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          price: parseInt(e.target.value) || 0,
                        }))
                      }
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400"
                      placeholder="e.g. 45000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Image
                    </label>
                    <select
                      value={formData.image}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, image: e.target.value }))
                      }
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400 cursor-pointer"
                    >
                      {availableImages.map((img) => (
                        <option key={img.value} value={img.value}>
                          {img.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          category: e.target.value as ShoeCategory,
                        }))
                      }
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400 cursor-pointer"
                    >
                      {categories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Gender
                    </label>
                    <select
                      value={formData.gender}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          gender: e.target.value as Gender,
                        }))
                      }
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400 cursor-pointer"
                    >
                      {genders.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          description: e.target.value,
                        }))
                      }
                      rows={3}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400 resize-none"
                      placeholder="Product description..."
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Available Sizes (UK)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {allSizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => toggleSize(size)}
                          className={`w-11 h-11 rounded-xl text-sm font-semibold border transition-all ${
                            formData.sizes.includes(size)
                              ? 'bg-amber-500 text-white border-amber-500'
                              : 'bg-white text-gray-500 border-gray-200 hover:border-amber-300'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-2 flex gap-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.featured}
                        onChange={(e) =>
                          setFormData((p) => ({
                            ...p,
                            featured: e.target.checked,
                          }))
                        }
                        className="w-4 h-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                      />
                      <span className="text-sm font-medium text-gray-700">
                        Featured Product
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.inStock}
                        onChange={(e) =>
                          setFormData((p) => ({
                            ...p,
                            inStock: e.target.checked,
                          }))
                        }
                        className="w-4 h-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                      />
                      <span className="text-sm font-medium text-gray-700">
                        In Stock
                      </span>
                    </label>
                  </div>
                </div>

                <div className="flex gap-3 mt-6 pt-6 border-t border-gray-100">
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-6 py-2.5 bg-amber-500 text-white rounded-xl font-bold text-sm hover:bg-amber-600 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    {isCreating ? 'Add Product' : 'Save Changes'}
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-medium text-sm hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Product List */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">
                All Products ({shoes.length})
              </h2>
              {!isCreating && !editingShoe && (
                <button
                  onClick={startCreating}
                  className="flex items-center gap-2 px-5 py-2.5 bg-amber-500 text-white rounded-xl font-bold text-sm hover:bg-amber-600 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add Product
                </button>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider px-5 py-4">
                        Product
                      </th>
                      <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider px-5 py-4 hidden sm:table-cell">
                        Category
                      </th>
                      <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider px-5 py-4">
                        Price
                      </th>
                      <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider px-5 py-4 hidden md:table-cell">
                        Status
                      </th>
                      <th className="text-right text-xs font-bold text-gray-500 uppercase tracking-wider px-5 py-4">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {shoes.map((shoe) => (
                      <tr
                        key={shoe.id}
                        className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                              <img
                                src={shoe.image}
                                alt=""
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).style.display =
                                    'none';
                                }}
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold text-gray-900 text-sm truncate max-w-[200px]">
                                {shoe.name}
                              </p>
                              <p className="text-xs text-gray-500">
                                {shoe.brand} · {shoe.gender}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4 hidden sm:table-cell">
                          <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded-lg">
                            {shoe.category}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span className="font-bold text-gray-900 text-sm">
                            {formatCurrency(shoe.price)}
                          </span>
                        </td>
                        <td className="px-5 py-4 hidden md:table-cell">
                          <div className="flex items-center gap-2">
                            {shoe.inStock ? (
                              <span className="flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 px-2.5 py-1 rounded-lg">
                                <CheckCircle2 className="w-3 h-3" /> In Stock
                              </span>
                            ) : (
                              <span className="flex items-center gap-1 text-xs font-medium text-red-700 bg-red-50 px-2.5 py-1 rounded-lg">
                                <AlertCircle className="w-3 h-3" /> Out
                              </span>
                            )}
                            {shoe.featured && (
                              <span className="text-xs font-medium text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg">
                                ⭐
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          {deleteConfirm === shoe.id ? (
                            <div className="flex items-center gap-2 justify-end">
                              <button
                                onClick={() => handleDelete(shoe.id)}
                                className="px-3 py-1.5 bg-red-500 text-white rounded-lg text-xs font-bold hover:bg-red-600"
                              >
                                Confirm
                              </button>
                              <button
                                onClick={() => setDeleteConfirm(null)}
                                className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1 justify-end">
                              <button
                                onClick={() => startEditing(shoe)}
                                className="p-2 hover:bg-amber-50 text-gray-500 hover:text-amber-600 rounded-lg transition-colors"
                                title="Edit"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setDeleteConfirm(shoe.id)}
                                className="p-2 hover:bg-red-50 text-gray-500 hover:text-red-600 rounded-lg transition-colors"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Recent Orders ({orders.length})
            </h2>

            {orders.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
                <ClipboardList className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 font-medium">No orders yet</p>
                <p className="text-sm text-gray-400 mt-1">
                  Orders placed via WhatsApp will appear here
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {[...orders].reverse().map((order) => (
                  <div
                    key={order.id}
                    className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-6 shadow-sm"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="font-bold text-gray-900 text-sm">
                          {order.id}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {new Date(order.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-lg text-xs font-bold ${
                          order.status === 'paid'
                            ? 'bg-green-50 text-green-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {order.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm mb-4">
                      <div>
                        <span className="text-gray-500">Customer:</span>{' '}
                        <span className="font-medium text-gray-900">
                          {order.customer.fullName}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Phone:</span>{' '}
                        <span className="font-medium text-gray-900">
                          {order.customer.phone}
                        </span>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="text-gray-500">Address:</span>{' '}
                        <span className="font-medium text-gray-900">
                          {order.customer.address}
                        </span>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 pt-3 space-y-2">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex justify-between text-sm"
                        >
                          <span className="text-gray-600">
                            {item.shoe.name} (UK {item.size}) × {item.quantity}
                          </span>
                          <span className="font-medium text-gray-900">
                            {formatCurrency(item.shoe.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                      <div className="flex justify-between pt-2 border-t border-gray-100 font-bold">
                        <span>Total</span>
                        <span className="text-amber-600">
                          {formatCurrency(order.total)}
                        </span>
                      </div>
                    </div>

                    {order.customer.notes && (
                      <div className="mt-3 p-3 bg-amber-50 rounded-xl text-xs text-amber-800">
                        📝 {order.customer.notes}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Settings className="w-5 h-5 text-amber-500" />
                Store Settings
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <MessageCircle className="w-4 h-4 inline mr-1.5 text-[#25D366]" />
                    Seller WhatsApp Number
                  </label>
                  <input
                    type="text"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400"
                    placeholder="+2348012345678"
                  />
                  <p className="text-xs text-gray-400 mt-1.5">
                    This is the number customers will send orders to via WhatsApp
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    💳 Paystack Public Key
                  </label>
                  <input
                    type="text"
                    value={paystackKey}
                    onChange={(e) => setPaystackKey(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400"
                    placeholder="pk_test_xxxxxxxxxxxxx"
                  />
                  <p className="text-xs text-gray-400 mt-1.5">
                    Used for online payment integration (optional)
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <button
                    onClick={handleSaveConfig}
                    className="flex items-center gap-2 px-8 py-3 bg-amber-500 text-white rounded-xl font-bold text-sm hover:bg-amber-600 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    Save Settings
                  </button>
                </div>
              </div>
            </div>

            {/* Info Box */}
            <div className="mt-6 p-5 bg-blue-50 rounded-2xl border border-blue-100">
              <h3 className="font-bold text-blue-900 text-sm mb-2">
                ℹ️ How WhatsApp Integration Works
              </h3>
              <ul className="space-y-1.5 text-xs text-blue-800">
                <li>
                  • When a customer places an order, a pre-formatted message is
                  created with all order details
                </li>
                <li>
                  • The message is sent to the WhatsApp number configured above
                </li>
                <li>
                  • The customer clicks "Send" in WhatsApp — no extra steps needed
                </li>
                <li>
                  • You receive the full order details and can respond directly
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
