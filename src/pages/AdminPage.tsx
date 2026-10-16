/// <reference types="vite/client" />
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
  ClipboardList,
  Upload,
  AlertCircle,
} from 'lucide-react';
import { useProductStore } from '../store/productStore';
import { Product, Category, ProductStatus } from '../types';
import { formatCurrency, getEffectivePrice } from '../utils/helpers';
import toast from 'react-hot-toast';

// ─── Security note ───────────────────────────────────────────────────────────
// VITE_ADMIN_PASSWORD is a client-side env var embedded in the bundle.
// This is a low-stakes gate (prevents casual/accidental access, not attacks).
// DO NOT store sensitive data (payment info, customer PII beyond WhatsApp
// handoff) in this app until a real backend auth solution is in place.
// ─────────────────────────────────────────────────────────────────────────────
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD ?? 'trippy-admin';

const categories: Category[] = ['Paintings', 'Prints', 'Playground'];
const statusOptions: { value: ProductStatus; label: string }[] = [
  { value: 'now-selling', label: 'Now Selling' },
  { value: 'discount',    label: 'Discount' },
  { value: 'sold-out',    label: 'Sold Out' },
];

const defaultProduct: Omit<Product, 'id'> = {
  name: '',
  artist: 'Trippy',
  description: '',
  price: 0,
  discountPrice: undefined,
  image: '',
  medium: '',
  dimensions: '',
  category: 'Paintings',
  status: 'now-selling',
  featured: false,
};

type Tab = 'products' | 'orders' | 'settings';

/* ── Shared input style ── */
const fieldClass =
  'w-full px-4 py-3 text-sm focus:outline-none transition-all duration-300';
const fieldStyle = {
  fontFamily: 'var(--font-body)',
  fontWeight: 300 as const,
  background: 'var(--paper)',
  border: '1px solid var(--ash-light)',
  color: 'var(--ink)',
};
const labelClass =
  'block text-[10px] uppercase tracking-[0.15em] mb-2';
const labelStyle = {
  fontFamily: 'var(--font-body)',
  color: 'var(--ash)',
  fontWeight: 500 as const,
};

export default function AdminPage() {
  const {
    products,
    config,
    orders,
    adminAuthenticated,
    setAdminAuth,
    addProduct,
    updateProduct,
    deleteProduct,
    updateConfig,
    initializeData,
  } = useProductStore();

  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<Omit<Product, 'id'>>(defaultProduct);
  const [whatsappNumber, setWhatsappNumber] = useState(config.whatsappNumber);
  const [cloudinaryCloudName, setCloudinaryCloudName] = useState(config.cloudinaryCloudName || '');
  const [cloudinaryUploadPreset, setCloudinaryUploadPreset] = useState(config.cloudinaryUploadPreset || '');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => { initializeData(); }, [initializeData]);

  useEffect(() => {
    setWhatsappNumber(config.whatsappNumber);
    setCloudinaryCloudName(config.cloudinaryCloudName || '');
    setCloudinaryUploadPreset(config.cloudinaryUploadPreset || '');
  }, [config]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAdminAuth(true);
      toast.success('Admin access granted');
    } else {
      toast.error('Incorrect password');
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) { toast.error('Product name is required'); return; }
    if (formData.price <= 0) { toast.error('Price must be greater than 0'); return; }
    if (formData.status === 'discount' && (!formData.discountPrice || formData.discountPrice <= 0)) {
      toast.error('Discount price is required when status is Discount'); return;
    }

    const productData = {
      ...formData,
      discountPrice: formData.status === 'discount' ? formData.discountPrice : undefined,
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
      toast.success('Product updated');
    } else {
      // generate a slug-like ID
      const id =
        `trippy-${formData.category.toLowerCase()}-` +
        formData.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .slice(0, 24) +
        '-' +
        Date.now().toString(36);
      addProduct({ id, ...productData });
      toast.success('Product added');
    }
    closeForm();
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({ ...product });
    setIsCreating(true);
  };

  const handleDelete = (id: string) => {
    deleteProduct(id);
    setDeleteConfirm(null);
    toast.success('Product removed');
  };

  const closeForm = () => {
    setIsCreating(false);
    setEditingProduct(null);
    setFormData(defaultProduct);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateConfig({ whatsappNumber, cloudinaryCloudName, cloudinaryUploadPreset });
    toast.success('Settings saved');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!cloudinaryCloudName || !cloudinaryUploadPreset) {
      toast.error('Configure Cloudinary in Settings first');
      return;
    }
    setIsUploading(true);
    const uploadData = new FormData();
    uploadData.append('file', file);
    uploadData.append('upload_preset', cloudinaryUploadPreset);
    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudinaryCloudName}/image/upload`,
        { method: 'POST', body: uploadData }
      );
      const data = await response.json();
      if (data.secure_url) {
        setFormData((prev) => ({ ...prev, image: data.secure_url }));
        toast.success('Image uploaded');
      } else {
        toast.error('Upload failed: ' + (data.error?.message || 'Unknown error'));
      }
    } catch {
      toast.error('Failed to upload image');
    } finally {
      setIsUploading(false);
    }
  };

  /* ──────────────────────────────────────────
     LOGIN SCREEN
  ────────────────────────────────────────── */
  if (!adminAuthenticated) {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-6 pt-24 lg:pt-28"
        style={{ background: 'var(--ink)' }}
      >
        <div
          className="w-full max-w-sm px-8 py-10"
          style={{ background: 'var(--paper)', border: '1px solid var(--ash-light)' }}
        >
          <Shield className="w-7 h-7 mb-6" strokeWidth={1} style={{ color: 'var(--ash)' }} />
          <h1
            className="mb-1"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '1.8rem', color: 'var(--ink)', lineHeight: 1 }}
          >
            Admin Access
          </h1>
          <p
            className="text-sm mb-8"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 300, color: 'var(--ash)' }}
          >
            Trippy store management
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5"
                strokeWidth={1.5}
                style={{ color: 'var(--ash)' }}
              />
              <input
                id="admin-password-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full pl-10 pr-4 py-3.5 text-sm focus:outline-none"
                style={{ ...fieldStyle, background: 'var(--white)' }}
              />
            </div>
            <button
              id="admin-login-btn"
              type="submit"
              className="w-full py-3.5 text-xs uppercase tracking-[0.15em] transition-opacity duration-300 hover:opacity-80"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                background: 'var(--ink)',
                color: 'var(--white)',
                letterSpacing: '0.15em',
              }}
            >
              Authenticate
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* ──────────────────────────────────────────
     ADMIN DASHBOARD
  ────────────────────────────────────────── */
  const tabs: { id: Tab; label: string; icon: typeof Package }[] = [
    { id: 'products', label: 'Products',  icon: Package },
    { id: 'orders',   label: 'Orders',    icon: ClipboardList },
    { id: 'settings', label: 'Settings',  icon: Settings },
  ];

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row pt-24 lg:pt-28"
      style={{ background: 'var(--paper)' }}
    >
      {/* ── Sidebar ── */}
      <aside
        className="w-full lg:w-64 flex-shrink-0 flex flex-col lg:min-h-[calc(100vh-7rem)] lg:sticky lg:top-28 lg:h-[calc(100vh-7rem)]"
        style={{ background: 'var(--ink)', borderRight: '1px solid var(--ink-deep)' }}
      >
        {/* Brand */}
        <div className="px-6 pt-8 pb-8" style={{ borderBottom: '1px solid var(--ink-deep)' }}>
          <span
            className="block"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 300,
              fontSize: '1.6rem',
              color: 'var(--white)',
              lineHeight: 1,
            }}
          >
            Trippy
          </span>
          <span
            className="text-[9px] uppercase tracking-[0.2em] mt-1 block"
            style={{ fontFamily: 'var(--font-body)', color: 'var(--ash-dark)' }}
          >
            Admin Panel
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              id={`admin-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className="w-full flex items-center gap-3 px-4 py-3 text-left text-xs uppercase tracking-[0.15em] transition-all duration-300"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: activeTab === tab.id ? 500 : 300,
                background: activeTab === tab.id ? 'var(--ink-mid)' : 'transparent',
                color: activeTab === tab.id ? 'var(--white)' : 'var(--ash-dark)',
                border: 'none',
                letterSpacing: '0.12em',
              }}
            >
              <tab.icon className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-4 pb-6" style={{ borderTop: '1px solid var(--ink-deep)' }}>
          <button
            id="admin-logout-btn"
            onClick={() => setAdminAuth(false)}
            className="mt-4 w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-[0.12em] transition-opacity duration-300 hover:opacity-70"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 300, color: 'var(--ash-dark)' }}
          >
            <LogOut className="w-4 h-4" strokeWidth={1.5} />
            Log Out
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="flex-1 min-w-0 p-6 lg:p-10">

        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <div>
            <p
              className="text-[10px] uppercase tracking-[0.2em] mb-2"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)', fontWeight: 500 }}
            >
              {activeTab === 'products' ? 'Inventory' : activeTab === 'orders' ? 'Orders' : 'Configuration'}
            </p>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 300,
                fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
                color: 'var(--ink)',
                lineHeight: 1,
              }}
            >
              {activeTab === 'products'
                ? 'Products'
                : activeTab === 'orders'
                ? 'Order Log'
                : 'Settings'}
            </h1>
          </div>

          {activeTab === 'products' && !isCreating && (
            <button
              id="add-product-btn"
              onClick={() => setIsCreating(true)}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-[0.15em] transition-opacity duration-300 hover:opacity-80"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                background: 'var(--ink)',
                color: 'var(--white)',
                letterSpacing: '0.15em',
              }}
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2} />
              Add Product
            </button>
          )}
        </header>

        {/* ─── PRODUCTS TAB ─── */}
        {activeTab === 'products' && (
          <>
            {isCreating ? (
              /* ── Product Form ── */
              <div style={{ background: 'var(--white)', border: '1px solid var(--ash-light)' }}>
                <div
                  className="flex justify-between items-center px-6 py-5"
                  style={{ borderBottom: '1px solid var(--ash-light)' }}
                >
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 400,
                      fontSize: '1.2rem',
                      color: 'var(--ink)',
                    }}
                  >
                    {editingProduct ? 'Edit Product' : 'New Product'}
                  </h2>
                  <button
                    onClick={closeForm}
                    className="p-2 transition-opacity duration-200 hover:opacity-50"
                    aria-label="Close form"
                  >
                    <X className="w-5 h-5" strokeWidth={1.5} style={{ color: 'var(--ash)' }} />
                  </button>
                </div>

                <form onSubmit={handleSaveProduct} className="px-6 py-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* ── Left column ── */}
                    <div className="space-y-5">
                      {/* Name */}
                      <div>
                        <label htmlFor="product-title-input" className={labelClass} style={labelStyle}>Product Title *</label>
                        <input
                          id="product-title-input"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={fieldClass}
                          style={fieldStyle}
                        />
                      </div>

                      {/* Artist */}
                      <div>
                        <label htmlFor="product-artist-input" className={labelClass} style={labelStyle}>Artist / Creator</label>
                        <input
                          id="product-artist-input"
                          type="text"
                          value={formData.artist}
                          onChange={(e) => setFormData({ ...formData, artist: e.target.value })}
                          className={fieldClass}
                          style={fieldStyle}
                        />
                      </div>

                      {/* Description */}
                      <div>
                        <label htmlFor="product-description-input" className={labelClass} style={labelStyle}>Description *</label>
                        <textarea
                          id="product-description-input"
                          required
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          rows={5}
                          className={`${fieldClass} resize-none`}
                          style={fieldStyle}
                        />
                      </div>

                      {/* Medium */}
                      <div>
                        <label htmlFor="product-medium-input" className={labelClass} style={labelStyle}>Medium</label>
                        <input
                          id="product-medium-input"
                          type="text"
                          placeholder="e.g. Oil on linen, Archival pigment print"
                          value={formData.medium ?? ''}
                          onChange={(e) => setFormData({ ...formData, medium: e.target.value })}
                          className={fieldClass}
                          style={fieldStyle}
                        />
                      </div>

                      {/* Dimensions */}
                      <div>
                        <label htmlFor="product-dimensions-input" className={labelClass} style={labelStyle}>Dimensions</label>
                        <input
                          id="product-dimensions-input"
                          type="text"
                          placeholder="e.g. 60 × 80 cm, A3, Standard"
                          value={formData.dimensions ?? ''}
                          onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                          className={fieldClass}
                          style={fieldStyle}
                        />
                      </div>
                    </div>

                    {/* ── Right column ── */}
                    <div className="space-y-5">
                      {/* Image URL */}
                      <div>
                        <label htmlFor="product-image-url-input" className={labelClass} style={labelStyle}>Image URL</label>
                        <input
                          id="product-image-url-input"
                          type="text"
                          placeholder="Paste Cloudinary or external URL"
                          value={formData.image}
                          onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                          className={fieldClass}
                          style={fieldStyle}
                        />
                      </div>

                      {/* Upload from local */}
                      <div>
                        <label htmlFor="product-image-file-input" className={labelClass} style={labelStyle}>Upload Image</label>
                        <label className="block cursor-pointer group">
                          <div
                            className="flex items-center justify-center gap-2 py-3 text-xs uppercase tracking-[0.12em] transition-opacity duration-300 group-hover:opacity-70"
                            style={{
                              border: '1px dashed var(--ash-light)',
                              color: 'var(--ash)',
                              fontFamily: 'var(--font-body)',
                              fontWeight: 400,
                            }}
                          >
                            <Upload className="w-3.5 h-3.5" strokeWidth={1.5} />
                            {isUploading ? 'Uploading…' : 'Upload from Device'}
                          </div>
                          <input
                            id="product-image-file-input"
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageUpload}
                            disabled={isUploading}
                          />
                        </label>
                        {formData.image && (
                          <div className="mt-3 relative" style={{ width: '100px', height: '130px' }}>
                            <img
                              src={formData.image}
                              alt="Preview"
                              className="w-full h-full object-cover"
                              style={{ border: '1px solid var(--ash-light)' }}
                            />
                            <button
                              type="button"
                              onClick={() => setFormData((prev) => ({ ...prev, image: '' }))}
                              className="absolute top-1 right-1 p-0.5 transition-opacity duration-200 hover:opacity-70"
                              style={{ background: 'var(--ink)', color: 'var(--white)' }}
                              aria-label="Remove image"
                            >
                              <X className="w-3 h-3" strokeWidth={2} />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Category */}
                      <div>
                        <label htmlFor="product-category-select" className={labelClass} style={labelStyle}>Category *</label>
                        <select
                          id="product-category-select"
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
                          className={fieldClass}
                          style={fieldStyle}
                        >
                          {categories.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>

                      {/* Status */}
                      <div>
                        <label htmlFor="product-status-select" className={labelClass} style={labelStyle}>Status *</label>
                        <select
                          id="product-status-select"
                          value={formData.status}
                          onChange={(e) =>
                            setFormData({ ...formData, status: e.target.value as ProductStatus })
                          }
                          className={fieldClass}
                          style={fieldStyle}
                        >
                          {statusOptions.map((s) => (
                            <option key={s.value} value={s.value}>{s.label}</option>
                          ))}
                        </select>
                      </div>

                      {/* Price */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="product-price-input" className={labelClass} style={labelStyle}>Price (₦) *</label>
                          <input
                            id="product-price-input"
                            type="number"
                            required
                            min={1}
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                            className={fieldClass}
                            style={fieldStyle}
                          />
                        </div>
                        {formData.status === 'discount' && (
                          <div>
                            <label htmlFor="product-discount-price-input" className={labelClass} style={labelStyle}>Discount Price (₦) *</label>
                            <input
                              id="product-discount-price-input"
                              type="number"
                              required
                              min={1}
                              value={formData.discountPrice ?? ''}
                              onChange={(e) =>
                                setFormData({ ...formData, discountPrice: Number(e.target.value) })
                              }
                              className={fieldClass}
                              style={fieldStyle}
                            />
                          </div>
                        )}
                      </div>

                      {/* Featured */}
                      <div className="flex items-center gap-3 pt-1">
                        <input
                          id="product-featured-check"
                          type="checkbox"
                          checked={formData.featured}
                          onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                          className="w-4 h-4 cursor-pointer"
                          style={{ accentColor: 'var(--ink)' }}
                        />
                        <label
                          htmlFor="product-featured-check"
                          className="text-xs uppercase tracking-[0.12em] cursor-pointer"
                          style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)', fontWeight: 400 }}
                        >
                          Mark as featured
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="mt-8 pt-6" style={{ borderTop: '1px solid var(--ash-light)' }}>
                    <div className="flex gap-3">
                      <button
                        type="submit"
                        id="save-product-btn"
                        className="flex-1 py-3.5 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.15em] transition-opacity duration-300 hover:opacity-80"
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontWeight: 500,
                          background: 'var(--ink)',
                          color: 'var(--white)',
                          letterSpacing: '0.15em',
                        }}
                      >
                        <Save className="w-3.5 h-3.5" strokeWidth={1.5} />
                        {editingProduct ? 'Update Product' : 'Save Product'}
                      </button>
                      <button
                        type="button"
                        onClick={closeForm}
                        className="px-6 py-3.5 text-xs uppercase tracking-[0.12em] transition-opacity duration-300 hover:opacity-60"
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontWeight: 400,
                          background: 'transparent',
                          border: '1px solid var(--ash-light)',
                          color: 'var(--ash-dark)',
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            ) : (
              /* ── Product Table ── */
              <div style={{ background: 'var(--white)', border: '1px solid var(--ash-light)' }}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--ash-light)', background: 'var(--paper)' }}>
                        {['Work', 'Category', 'Price', 'Status', 'Actions'].map((h, i) => (
                          <th
                            key={h}
                            className="px-5 py-4 text-[9px] uppercase tracking-[0.2em]"
                            style={{
                              fontFamily: 'var(--font-body)',
                              color: 'var(--ash)',
                              fontWeight: 500,
                              textAlign: i === 4 ? 'right' : 'left',
                            }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {products.length === 0 && (
                        <tr>
                          <td colSpan={5} className="px-5 py-10 text-center text-sm" style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)', fontWeight: 300, fontStyle: 'italic' }}>
                            No products yet. Add one above.
                          </td>
                        </tr>
                      )}
                      {products.map((product) => {
                        const effectivePrice = getEffectivePrice(product);
                        return (
                          <tr
                            key={product.id}
                            style={{ borderBottom: '1px solid var(--ash-light)' }}
                            className="transition-colors duration-200 hover:bg-[var(--paper)]"
                          >
                            {/* Work */}
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-4">
                                <div
                                  className="flex-shrink-0 overflow-hidden"
                                  style={{ width: '44px', height: '56px', background: 'var(--paper)' }}
                                >
                                  {product.image && (
                                    <img
                                      src={product.image}
                                      alt={product.name}
                                      className="w-full h-full object-cover"
                                    />
                                  )}
                                </div>
                                <div>
                                  <p
                                    className="text-sm line-clamp-1"
                                    style={{ fontFamily: 'var(--font-display)', fontWeight: 400, color: 'var(--ink)', fontSize: '1rem' }}
                                  >
                                    {product.name}
                                  </p>
                                  <p
                                    className="text-[10px] mt-0.5"
                                    style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)', fontStyle: 'italic' }}
                                  >
                                    {product.artist}
                                  </p>
                                </div>
                              </div>
                            </td>

                            {/* Category */}
                            <td className="px-5 py-4">
                              <span
                                className="px-2.5 py-1 text-[9px] uppercase tracking-[0.15em]"
                                style={{
                                  fontFamily: 'var(--font-body)',
                                  background: 'var(--paper)',
                                  color: 'var(--ash-dark)',
                                  border: '1px solid var(--ash-light)',
                                }}
                              >
                                {product.category}
                              </span>
                            </td>

                            {/* Price */}
                            <td className="px-5 py-4">
                              <p
                                className="text-sm"
                                style={{ fontFamily: 'var(--font-display)', fontWeight: 500, color: 'var(--ink)', fontSize: '1rem' }}
                              >
                                {formatCurrency(effectivePrice)}
                              </p>
                              {product.status === 'discount' && (
                                <p
                                  className="text-[10px]"
                                  style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)', textDecoration: 'line-through' }}
                                >
                                  {formatCurrency(product.price)}
                                </p>
                              )}
                            </td>

                            {/* Status */}
                            <td className="px-5 py-4">
                              <span
                                className="px-2.5 py-1 text-[9px] uppercase tracking-[0.12em]"
                                style={{
                                  fontFamily: 'var(--font-body)',
                                  background:
                                    product.status === 'sold-out'
                                      ? 'var(--ash-light)'
                                      : product.status === 'discount'
                                      ? 'var(--ink-mid)'
                                      : 'var(--ink)',
                                  color:
                                    product.status === 'sold-out'
                                      ? 'var(--ash-dark)'
                                      : 'var(--white)',
                                }}
                              >
                                {product.status === 'now-selling'
                                  ? 'Selling'
                                  : product.status === 'discount'
                                  ? 'Discount'
                                  : 'Sold Out'}
                              </span>
                            </td>

                            {/* Actions */}
                            <td className="px-5 py-4 text-right">
                              <div className="flex justify-end gap-2">
                                <button
                                  onClick={() => handleEdit(product)}
                                  title="Edit"
                                  className="p-2 transition-opacity duration-200 hover:opacity-50"
                                >
                                  <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} style={{ color: 'var(--ash)' }} />
                                </button>
                                <button
                                  onClick={() => setDeleteConfirm(product.id)}
                                  title="Delete"
                                  className="p-2 transition-opacity duration-200 hover:opacity-50"
                                >
                                  <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} style={{ color: 'var(--ash)' }} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}

        {/* ─── ORDERS TAB ─── */}
        {activeTab === 'orders' && (
          <div style={{ background: 'var(--white)', border: '1px solid var(--ash-light)' }}>
            {orders.length === 0 ? (
              <div className="px-6 py-20 text-center">
                <ClipboardList className="w-10 h-10 mx-auto mb-4" strokeWidth={1} style={{ color: 'var(--ash-light)' }} />
                <p
                  className="mb-2"
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '1.3rem', color: 'var(--ink)' }}
                >
                  No orders yet
                </p>
                <p
                  className="text-sm"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 300, color: 'var(--ash)' }}
                >
                  Orders placed through WhatsApp checkout will appear here.
                </p>
              </div>
            ) : (
              <div className="divide-y" style={{ borderColor: 'var(--ash-light)' }}>
                {orders.map((order) => (
                  <div key={order.id} className="px-6 py-6">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-4">
                      <div>
                        <p
                          className="text-xs uppercase tracking-[0.12em]"
                          style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)', fontWeight: 500 }}
                        >
                          Order #{order.id}
                        </p>
                        <p
                          className="mt-0.5 text-[10px]"
                          style={{ fontFamily: 'var(--font-body)', color: 'var(--ash-dark)', fontWeight: 300 }}
                        >
                          {new Date(order.createdAt).toLocaleDateString('en-NG', {
                            day: 'numeric', month: 'long', year: 'numeric',
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <p
                          className="text-[10px] uppercase tracking-[0.1em]"
                          style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)', fontWeight: 500 }}
                        >
                          {order.customer.fullName}
                        </p>
                        <p
                          style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '1.2rem', color: 'var(--ink)' }}
                        >
                          {formatCurrency(order.total)}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-1.5 pl-0">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex justify-between text-sm"
                          style={{
                            fontFamily: 'var(--font-body)',
                            fontWeight: 300,
                            color: 'var(--ash-dark)',
                          }}
                        >
                          <span>{item.product.name} × {item.quantity}</span>
                          <span>{formatCurrency(getEffectivePrice(item.product) * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ─── SETTINGS TAB ─── */}
        {activeTab === 'settings' && (
          <div
            className="max-w-xl"
            style={{ background: 'var(--white)', border: '1px solid var(--ash-light)' }}
          >
            <div className="px-6 py-5" style={{ borderBottom: '1px solid var(--ash-light)' }}>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  fontSize: '1.2rem',
                  color: 'var(--ink)',
                }}
              >
                Store Configuration
              </h2>
            </div>
            <form onSubmit={handleSaveSettings} className="px-6 py-8 space-y-6">

              {/* WhatsApp */}
              <div>
                <label className={labelClass} style={labelStyle}>WhatsApp Number (with country code)</label>
                <input
                  type="text"
                  id="settings-whatsapp"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="+2348012345678"
                  className={fieldClass}
                  style={fieldStyle}
                />
                <p
                  className="mt-2 text-[11px] leading-relaxed"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 300, color: 'var(--ash)', fontStyle: 'italic' }}
                >
                  This number receives all WhatsApp checkout messages. Include the country code.
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--ash-light)', paddingTop: '1.5rem' }}>
                <p
                  className="text-[10px] uppercase tracking-[0.15em] mb-5"
                  style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)', fontWeight: 500 }}
                >
                  Cloudinary Image Uploads (optional)
                </p>
                <div className="space-y-4">
                  <div>
                    <label className={labelClass} style={labelStyle}>Cloud Name</label>
                    <input
                      type="text"
                      value={cloudinaryCloudName}
                      onChange={(e) => setCloudinaryCloudName(e.target.value)}
                      placeholder="e.g. trippy-art"
                      className={fieldClass}
                      style={fieldStyle}
                    />
                  </div>
                  <div>
                    <label className={labelClass} style={labelStyle}>Upload Preset</label>
                    <input
                      type="text"
                      value={cloudinaryUploadPreset}
                      onChange={(e) => setCloudinaryUploadPreset(e.target.value)}
                      placeholder="e.g. trippy_unsigned"
                      className={fieldClass}
                      style={fieldStyle}
                    />
                  </div>
                </div>
                <div
                  className="flex gap-3 mt-4 p-4"
                  style={{ background: 'var(--paper)', border: '1px solid var(--ash-light)' }}
                >
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" strokeWidth={1.5} style={{ color: 'var(--ash)' }} />
                  <p
                    className="text-[11px] leading-relaxed"
                    style={{ fontFamily: 'var(--font-body)', fontWeight: 300, color: 'var(--ash-dark)' }}
                  >
                    Upload preset must be set to <strong style={{ fontWeight: 500 }}>Unsigned</strong> in your Cloudinary dashboard to allow client-side uploads.
                  </p>
                </div>
              </div>

              <button
                id="save-settings-btn"
                type="submit"
                className="w-full py-3.5 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.15em] transition-opacity duration-300 hover:opacity-80"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                  background: 'var(--ink)',
                  color: 'var(--white)',
                  letterSpacing: '0.15em',
                }}
              >
                <Save className="w-3.5 h-3.5" strokeWidth={1.5} />
                Save Settings
              </button>
            </form>
          </div>
        )}
      </main>

      {/* ── Delete Confirmation Modal ── */}
      {deleteConfirm && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-6"
          style={{ background: 'rgba(10,10,10,0.7)', backdropFilter: 'blur(4px)' }}
        >
          <div
            className="w-full max-w-xs px-8 py-8"
            style={{ background: 'var(--paper)', border: '1px solid var(--ash-light)' }}
          >
            <Trash2 className="w-7 h-7 mb-5" strokeWidth={1} style={{ color: 'var(--ash)' }} />
            <h3
              className="mb-2"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '1.4rem', color: 'var(--ink)', lineHeight: 1 }}
            >
              Remove product?
            </h3>
            <p
              className="text-sm mb-8"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 300, color: 'var(--ash)' }}
            >
              This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 py-3 text-xs uppercase tracking-[0.12em] transition-opacity duration-200 hover:opacity-60"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 400,
                  background: 'transparent',
                  border: '1px solid var(--ash-light)',
                  color: 'var(--ash-dark)',
                }}
              >
                Cancel
              </button>
              <button
                id="confirm-delete-btn"
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 py-3 text-xs uppercase tracking-[0.12em] transition-opacity duration-200 hover:opacity-80"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                  background: 'var(--ink)',
                  color: 'var(--white)',
                }}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
