
import React, { useState, useEffect, useMemo } from 'react';
import { ShoppingCart, User as UserIcon, LogOut, Menu, X, Search, Globe, ChevronRight, CheckCircle, Package, Settings, Plus, LayoutDashboard, Mail, Phone } from 'lucide-react';
import { User, Product, Language, UserRole, CartItem } from './types';
import { CATEGORIES, INITIAL_PRODUCTS, LANGUAGES, TRANSLATIONS } from './constants';

// --- Helper Components ---

const Navbar: React.FC<{
  user: User | null;
  lang: Language;
  setLang: (l: Language) => void;
  cartCount: number;
  onOpenCart: () => void;
  onLogout: () => void;
  onNavigate: (page: string) => void;
}> = ({ user, lang, setLang, cartCount, onOpenCart, onLogout, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Package className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Murikimpano
            </span>
          </div>

          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                className="w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded-full focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
              />
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <div className="relative group">
              <button className="flex items-center gap-1 text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md font-medium transition-colors">
                <Globe className="w-5 h-5" />
                <span>{LANGUAGES.find(l => l.code === lang)?.name}</span>
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-xl py-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code as Language)}
                    className={`w-full text-left px-4 py-2 hover:bg-gray-50 ${lang === l.code ? 'text-indigo-600 font-bold' : ''}`}
                  >
                    {l.name}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={onOpenCart} className="relative p-2 text-gray-600 hover:text-indigo-600">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </button>

            {user ? (
              <div className="relative group">
                <button className="flex items-center gap-2 border px-3 py-1.5 rounded-full hover:bg-gray-50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
                    {user.profilePhoto ? (
                      <img src={user.profilePhoto} className="w-full h-full rounded-full object-cover" alt="Profile" />
                    ) : (
                      <UserIcon className="w-5 h-5 text-indigo-600" />
                    )}
                  </div>
                  <span className="text-sm font-medium">{user.fullName.split(' ')[0]}</span>
                </button>
                <div className="absolute right-0 mt-2 w-56 bg-white border rounded-lg shadow-xl py-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all">
                  <div className="px-4 py-2 border-b">
                    <p className="text-sm font-bold text-gray-900">{user.fullName}</p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                  </div>
                  <button onClick={() => onNavigate('profile')} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2">
                    <UserIcon className="w-4 h-4" /> {t.profile}
                  </button>
                  {user.role === UserRole.ADMIN && (
                    <button onClick={() => onNavigate('admin')} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2">
                      <LayoutDashboard className="w-4 h-4" /> {t.adminPanel}
                    </button>
                  )}
                  {user.role === UserRole.SELLER && (
                    <button onClick={() => onNavigate('seller')} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2">
                      <Package className="w-4 h-4" /> {t.sellerPanel}
                    </button>
                  )}
                  <button onClick={onLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                    <LogOut className="w-4 h-4" /> {t.logout}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex gap-2">
                <button onClick={() => onNavigate('login')} className="px-4 py-2 text-indigo-600 font-medium hover:bg-indigo-50 rounded-lg">
                  {t.login}
                </button>
                <button onClick={() => onNavigate('register')} className="px-4 py-2 bg-indigo-600 text-white font-medium hover:bg-indigo-700 rounded-lg shadow-sm">
                  {t.register}
                </button>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button onClick={onOpenCart} className="relative p-2 text-gray-600">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{cartCount}</span>}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-600">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-white px-4 py-6 space-y-4">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input type="text" placeholder={t.searchPlaceholder} className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg outline-none" />
          </div>
          <div className="flex flex-wrap gap-2">
            {LANGUAGES.map(l => (
              <button key={l.code} onClick={() => setLang(l.code as Language)} className={`px-3 py-1 text-xs rounded-full border ${lang === l.code ? 'bg-indigo-600 text-white border-indigo-600' : 'text-gray-600'}`}>
                {l.name}
              </button>
            ))}
          </div>
          {!user ? (
            <div className="flex flex-col gap-2">
              <button onClick={() => onNavigate('login')} className="w-full py-3 text-center border rounded-lg">{t.login}</button>
              <button onClick={() => onNavigate('register')} className="w-full py-3 text-center bg-indigo-600 text-white rounded-lg">{t.register}</button>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="font-bold text-gray-900 border-b pb-2">{user.fullName}</p>
              <button onClick={() => onNavigate('profile')} className="w-full text-left py-2 flex items-center gap-2"><UserIcon className="w-4 h-4" /> {t.profile}</button>
              <button onClick={onLogout} className="w-full text-left py-2 text-red-600 flex items-center gap-2"><LogOut className="w-4 h-4" /> {t.logout}</button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Package className="text-indigo-400 w-6 h-6" />
              <span className="text-xl font-bold text-white">Murikimpano</span>
            </div>
            <p className="text-sm leading-relaxed">
              Global e-commerce platform bridging gaps between buyers and sellers worldwide. Experience secure and fast trade.
            </p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">{t.categories}</h3>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.map(cat => (
                <li key={cat.id} className="hover:text-indigo-400 cursor-pointer">{cat.name[lang]}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-indigo-400 cursor-pointer">About Us</li>
              <li className="hover:text-indigo-400 cursor-pointer">Terms & Conditions</li>
              <li className="hover:text-indigo-400 cursor-pointer">Privacy Policy</li>
              <li className="hover:text-indigo-400 cursor-pointer">Shipping Info</li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">{t.contactUs}</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-2">
                <div className="bg-green-600/20 p-2 rounded-lg"><Phone className="w-4 h-4 text-green-500" /></div>
                {t.whatsApp}
              </li>
              <li className="flex items-center gap-2">
                <div className="bg-blue-600/20 p-2 rounded-lg"><Mail className="w-4 h-4 text-blue-500" /></div>
                {t.supportEmail}
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs">
          &copy; {new Date().getFullYear()} Murikimpano Market. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

// --- Page Components ---

const HomePage: React.FC<{ lang: Language; products: Product[]; onAddToCart: (id: string) => void }> = ({ lang, products, onAddToCart }) => {
  const t = TRANSLATIONS[lang];
  return (
    <div className="space-y-12 pb-20">
      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden rounded-3xl mx-4 sm:mx-8 mt-6">
        <img src="https://picsum.photos/seed/market/1600/600" className="absolute inset-0 w-full h-full object-cover" alt="Hero" />
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center px-8 sm:px-16 text-white">
          <h1 className="text-4xl sm:text-6xl font-extrabold mb-4 max-w-2xl leading-tight">
            {t.heroTitle}
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-xl">
            {t.heroSub}
          </p>
          <div className="flex gap-4">
            <button className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-full transition-all shadow-lg hover:shadow-indigo-500/25">
              Shop Now
            </button>
            <button className="px-8 py-3 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white font-bold rounded-full transition-all">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
          <Menu className="text-indigo-600" /> {t.categories}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {CATEGORIES.map(cat => (
            <div key={cat.id} className="group cursor-pointer bg-white p-6 rounded-2xl border hover:border-indigo-600 transition-all text-center shadow-sm hover:shadow-xl">
              <div className="bg-indigo-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                 <Package className="text-indigo-600 w-8 h-8" />
              </div>
              <h3 className="font-bold text-gray-900">{cat.name[lang]}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold mb-2">{t.featuredProducts}</h2>
            <div className="h-1 w-20 bg-indigo-600 rounded-full"></div>
          </div>
          <button className="text-indigo-600 font-bold flex items-center gap-1 hover:gap-2 transition-all">
            See All <ChevronRight className="w-5 h-5" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.filter(p => p.status === 'APPROVED').map(product => (
            <div key={product.id} className="group bg-white rounded-2xl border overflow-hidden hover:shadow-2xl transition-all relative">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={product.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={product.name} />
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-gray-900 group-hover:text-indigo-600 transition-colors">{product.name}</h3>
                  <span className="text-indigo-600 font-black">${product.price}</span>
                </div>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{product.description}</p>
                <div className="flex items-center gap-1 text-xs text-yellow-500 mb-4">
                  {"★".repeat(Math.floor(product.rating))}
                  <span className="text-gray-400 ml-1">({product.rating})</span>
                </div>
                <button
                  onClick={() => onAddToCart(product.id)}
                  className="w-full py-2.5 bg-gray-900 group-hover:bg-indigo-600 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" /> {t.addToCart}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const RegisterPage: React.FC<{ lang: Language; onRegister: (u: User) => void; onNavigate: (p: string) => void }> = ({ lang, onRegister, onNavigate }) => {
  const t = TRANSLATIONS[lang];
  const [step, setStep] = useState(1); // 1: Form, 2: Verification
  const [formData, setFormData] = useState({
    fullName: '', phone: '', nationalId: '', country: '', email: '', password: '', role: UserRole.BUYER
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleVerify = () => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      isVerified: true,
      createdAt: Date.now(),
    };
    onRegister(newUser);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
        {step === 1 ? (
          <>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-2">{t.register}</h2>
              <p className="text-gray-500">Create your global account today</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.fullName}</label>
                  <input required value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} className="w-full p-2.5 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.phone}</label>
                  <input required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full p-2.5 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="+257..." />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.nationalId}</label>
                  <input required value={formData.nationalId} onChange={e => setFormData({...formData, nationalId: e.target.value})} className="w-full p-2.5 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="ID Number" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.country}</label>
                <input required value={formData.country} onChange={e => setFormData({...formData, country: e.target.value})} className="w-full p-2.5 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Burundi" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.email}</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full p-2.5 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="example@mail.com" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.password} (min 8 chars)</label>
                  <input required minLength={8} type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full p-2.5 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.role}</label>
                <div className="flex gap-4">
                   <button type="button" onClick={() => setFormData({...formData, role: UserRole.BUYER})} className={`flex-1 py-3 border rounded-xl font-bold transition-all ${formData.role === UserRole.BUYER ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-200' : 'text-gray-500'}`}>{t.buyer}</button>
                   <button type="button" onClick={() => setFormData({...formData, role: UserRole.SELLER})} className={`flex-1 py-3 border rounded-xl font-bold transition-all ${formData.role === UserRole.SELLER ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-200' : 'text-gray-500'}`}>{t.seller}</button>
                </div>
              </div>
              <button type="submit" className="w-full py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-colors shadow-lg mt-4">
                Continue
              </button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <div className="bg-indigo-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail className="text-indigo-600 w-10 h-10" />
            </div>
            <h2 className="text-3xl font-extrabold mb-2">{t.verifyAccount}</h2>
            <p className="text-gray-500 mb-8">{t.verificationSent}</p>
            <div className="space-y-4">
              <input maxLength={4} className="w-full p-4 border rounded-xl text-center text-3xl tracking-[1rem] font-black outline-none focus:ring-2 focus:ring-indigo-500" placeholder="0000" />
              <button onClick={handleVerify} className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200">
                {t.verify}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const LoginPage: React.FC<{ lang: Language; onLogin: (email: string) => void; onNavigate: (p: string) => void }> = ({ lang, onLogin, onNavigate }) => {
  const t = TRANSLATIONS[lang];
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
        <div className="text-center mb-8">
          <div className="bg-indigo-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Package className="text-white w-8 h-8" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">{t.login}</h2>
          <p className="text-gray-500">Welcome back to Murikimpano</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onLogin(email); }} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.email}</label>
            <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="murikimpanomarket@gmail.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.password}</label>
            <input required type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>
          <button type="submit" className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
            {t.login}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-500">
          Don't have an account? <button onClick={() => onNavigate('register')} className="text-indigo-600 font-bold hover:underline">Register now</button>
        </p>
      </div>
    </div>
  );
};

const AdminDashboard: React.FC<{ lang: Language; products: Product[]; setProducts: React.Dispatch<React.SetStateAction<Product[]>> }> = ({ lang, products, setProducts }) => {
  const t = TRANSLATIONS[lang];
  const [activeTab, setActiveTab] = useState<'products' | 'requests'>('products');

  const approveProduct = (id: string) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, status: 'APPROVED' } : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-white rounded-3xl shadow-sm border p-8">
        <h1 className="text-3xl font-black mb-8">{t.adminPanel}</h1>
        <div className="flex gap-4 mb-8 border-b pb-4">
          <button onClick={() => setActiveTab('products')} className={`px-4 py-2 font-bold ${activeTab === 'products' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-400'}`}>All Products</button>
          <button onClick={() => setActiveTab('requests')} className={`px-4 py-2 font-bold ${activeTab === 'requests' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-400'}`}>Approvals</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-gray-400 text-sm uppercase">
                <th className="py-4 font-medium">Product</th>
                <th className="py-4 font-medium">Seller</th>
                <th className="py-4 font-medium">Price</th>
                <th className="py-4 font-medium">Status</th>
                <th className="py-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.filter(p => activeTab === 'requests' ? p.status === 'PENDING' : true).map(product => (
                <tr key={product.id} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <img src={product.images[0]} className="w-12 h-12 rounded-lg object-cover" alt="" />
                      <span className="font-bold">{product.name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-gray-500">{product.sellerName}</td>
                  <td className="py-4 font-bold text-indigo-600">${product.price}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${product.status === 'APPROVED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex gap-2">
                      {product.status === 'PENDING' && (
                        <button onClick={() => approveProduct(product.id)} className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors">
                          <CheckCircle className="w-5 h-5" />
                        </button>
                      )}
                      <button onClick={() => deleteProduct(product.id)} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Persistence
  useEffect(() => {
    const savedUser = localStorage.getItem('murikimpano_user');
    if (savedUser) setUser(JSON.parse(savedUser));
    const savedProducts = localStorage.getItem('murikimpano_products');
    if (savedProducts) setProducts(JSON.parse(savedProducts));
  }, []);

  useEffect(() => {
    localStorage.setItem('murikimpano_products', JSON.stringify(products));
  }, [products]);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('murikimpano_user');
    setCurrentPage('home');
  };

  const handleRegister = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('murikimpano_user', JSON.stringify(newUser));
    setCurrentPage('home');
  };

  const handleLogin = (email: string) => {
    // Admin mock
    if (email === 'murikimpanomarket@gmail.com') {
      const adminUser: User = {
        id: 'admin',
        fullName: 'Admin Murikimpano',
        phone: '+257 65 72 75 5',
        nationalId: 'ADMIN-001',
        country: 'Burundi',
        email: 'murikimpanomarket@gmail.com',
        role: UserRole.ADMIN,
        isVerified: true,
        createdAt: Date.now(),
      };
      setUser(adminUser);
      localStorage.setItem('murikimpano_user', JSON.stringify(adminUser));
    } else {
      // Mock generic buyer
      const genericUser: User = {
        id: 'user-' + Math.random().toString(36).substr(2, 4),
        fullName: 'Demo User',
        phone: '12345678',
        nationalId: 'ID-123',
        country: 'Unknown',
        email,
        role: UserRole.BUYER,
        isVerified: true,
        createdAt: Date.now(),
      };
      setUser(genericUser);
      localStorage.setItem('murikimpano_user', JSON.stringify(genericUser));
    }
    setCurrentPage('home');
  };

  const addToCart = (productId: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.productId === productId);
      if (existing) return prev.map(i => i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(i => i.productId !== productId));
  };

  const cartTotal = useMemo(() => {
    return cart.reduce((acc, item) => {
      const p = products.find(prod => prod.id === item.productId);
      return acc + (p ? p.price * item.quantity : 0);
    }, 0);
  }, [cart, products]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage lang={lang} products={products} onAddToCart={addToCart} />;
      case 'register': return <RegisterPage lang={lang} onRegister={handleRegister} onNavigate={setCurrentPage} />;
      case 'login': return <LoginPage lang={lang} onLogin={handleLogin} onNavigate={setCurrentPage} />;
      case 'admin': return <AdminDashboard lang={lang} products={products} setProducts={setProducts} />;
      case 'profile': return (
        <div className="max-w-4xl mx-auto py-12 px-4">
           <div className="bg-white rounded-3xl border shadow-sm p-8">
             <div className="flex items-center gap-6 mb-8 border-b pb-8">
               <div className="w-24 h-24 rounded-3xl bg-indigo-100 flex items-center justify-center border-4 border-indigo-50">
                  <UserIcon className="w-12 h-12 text-indigo-600" />
               </div>
               <div>
                  <h1 className="text-3xl font-black text-gray-900">{user?.fullName}</h1>
                  <p className="text-gray-500">{user?.email}</p>
                  <span className="inline-block mt-2 px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider">{user?.role}</span>
               </div>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="font-bold text-lg border-l-4 border-indigo-600 pl-3">Contact Details</h3>
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-700">{user?.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
                    <Globe className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-700">{user?.country}</span>
                  </div>
                </div>
                <div className="space-y-4">
                   <h3 className="font-bold text-lg border-l-4 border-indigo-600 pl-3">Account Status</h3>
                   <div className="flex items-center gap-3 p-4 bg-green-50 rounded-2xl border border-green-100">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-green-700 font-medium">Verified Account</span>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
                    <Settings className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-700">Account Preferences</span>
                  </div>
                </div>
             </div>
           </div>
        </div>
      );
      default: return <HomePage lang={lang} products={products} onAddToCart={addToCart} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        user={user}
        lang={lang}
        setLang={setLang}
        cartCount={cart.length}
        onOpenCart={() => setIsCartOpen(true)}
        onLogout={handleLogout}
        onNavigate={setCurrentPage}
      />

      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer lang={lang} />

      {/* Cart Drawer Overlay */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col transform transition-transform animate-slide-in-right">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-2xl font-black">Shopping Cart ({cart.length})</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full"><X /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                  <ShoppingCart className="w-16 h-16 opacity-20" />
                  <p>Your cart is empty.</p>
                </div>
              ) : (
                cart.map(item => {
                  const p = products.find(prod => prod.id === item.productId);
                  if (!p) return null;
                  return (
                    <div key={item.productId} className="flex gap-4 border-b pb-6 group">
                      <img src={p.images[0]} className="w-20 h-20 rounded-xl object-cover shadow-sm" alt={p.name} />
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 mb-1">{p.name}</h4>
                        <p className="text-sm text-gray-500 mb-2">Quantity: {item.quantity}</p>
                        <div className="flex justify-between items-center">
                          <span className="text-indigo-600 font-black">${p.price * item.quantity}</span>
                          <button onClick={() => removeFromCart(item.productId)} className="text-xs text-red-500 font-bold hover:underline">Remove</button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
            {cart.length > 0 && (
              <div className="p-6 bg-gray-50 space-y-4">
                <div className="flex justify-between text-xl font-black">
                  <span>Total</span>
                  <span className="text-indigo-600">${cartTotal}</span>
                </div>
                <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-xl shadow-indigo-200 transition-all">
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
