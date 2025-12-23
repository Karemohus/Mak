
import React, { useState, useEffect } from 'react';
import { ShoppingCart, ArrowRight, Store, Star, BellRing, Info, Phone } from 'lucide-react';
import { PRODUCTS, CATEGORIES as INITIAL_CATEGORIES } from './constants';
import { CategoryId, Product, CartItem, Category, StoreSettings, StaffMember, Supplier } from './types';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';
import PromoModal from './components/PromoModal';
import CheckoutModal from './components/CheckoutModal'; 
import PointsModal from './components/PointsModal';
import InfoSection from './components/InfoSection'; 
import JourneyMap from './components/JourneyMap';
import Footer from './components/Footer'; 
import AdminDashboard from './components/AdminDashboard'; 
import DriverDashboard from './components/DriverDashboard';
import CSDashboard from './components/CSDashboard';
import InventoryDashboard from './components/InventoryDashboard';

function App() {
  const [currentUser, setCurrentUser] = useState<StaffMember | null>(null);
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminLogin, setShowAdminLogin] = useState(false);

  // --- Dynamic Data State ---
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]); // New Suppliers State
  
  // Default Settings with Content
  const [settings, setSettings] = useState<StoreSettings>({
    pointsSystem: { 
        active: true, 
        value: 10, // Spend 10 EGP = 1 Point
        redemptionValue: 1 // 1 Point = 1 EGP
    },
    deliveryFee: 15,
    announcement: { active: false, message: '' },
    socialMedia: {
        facebook: '#',
        instagram: '#',
        phone: '+20 100 123 4567',
        email: 'support@makanak.com'
    },
    paymentInfo: {
        vodafoneCash: '01012345678',
        instaPay: 'username@instapay'
    },
    promo: {
        isActive: true,
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
        topBadge: "عرض الأسبوع 🔥",
        title: "خضارك الطازة\nواصل لحد بابك",
        description: "استخدمي الكود واحصلي على خصم مميز على أول طلب خضار وفاكهة.",
        code: "MAKANAK20",
        buttonText: "تسوقي الآن"
    },
    content: {
      hero: {
        badge: "أسعار الجملة للجمهور - وفر فلوسك",
        titleLine1: "سوق الجملة..",
        titleHighlight: "في بيتك 🏠",
        description: "يا ست الكل، ليه تشتري بالغالي لما ممكن تشتري بسعر الجملة؟ جمعنا ليكي طلبات البيت من المصدر مباشرة، ووفرنا عليكي مشوار السوق وحلقات الخضار."
      },
      features: [
        { title: "اطلبي بالتليفون", description: "مش بتعرفي تستخدمي النت؟ كلمينا واحنا نعملك الطلب فوراً." },
        { title: "طازة من المزرعة", description: "خضار وفاكهة فريش، كأنك لسه قاطفاهم بإيدك." },
        { title: "أرخص سعر", description: "مقارنة بأسعار السوق، إحنا بنبيعلك بسعر الجملة الحقيقي." }
      ],
      journey: {
        title: 'رحلة طلبك في "مكانك"',
        steps: [
            { title: "اختاري طلباتك", description: "تصفحي الأقسام (خضار، فاكهة، لحوم..) أو كلمينا نطلبلك." },
            { title: "راجعي السلة", description: "زودي الكميات براحتك، وتأكدي من كل احتياجات البيت." },
            { title: "بياناتك محفوظة", description: "سجلي عنوانك مرة واحدة، والمرة الجاية هنملاه تلقائياً برقم تليفونك." },
            { title: "الدفع والنقاط", description: "ادفعي عند الاستلام، واكسبي نقاط خصم على كل جنيه بتصرفيه." }
        ]
      },
      sections: {
        categoriesTitle: "تسوّقي حسب القسم 🍅",
        categoriesSubtitle: "كل اللي محتاجه البيت، عندنا وبأقل الأسعار"
      },
      info: {
        terms: [
            { title: "سياسة الاسترجاع", description: "حقك مضمون! تقدري ترجعي أي منتج تالف أو غير مطابق للمواصفات في نفس وقت الاستلام مع المندوب فوراً بدون أي تكلفة." },
            { title: "مواعيد التوصيل", description: "الطلبات قبل الساعة 12 ظهراً بتوصل في نفس اليوم. الطلبات المسائية بتوصل تاني يوم الصبح بدري عشان نضمنلك الحاجة طازة." },
            { title: "خدمة كبار السن", description: "لو التطبيق صعب عليكي، اضغطي على زرار الاتصال واحنا هنكلمك وناخد طلبك ونوصلهولك." }
        ],
        quality: {
            title: "ضمان الجودة",
            description: "إحنا في \"مكانك\" بنضمنلك خضار وفاكهة فرز أول، مغسول ومغلف بعناية عشان يوصلك طازة ونضيف لحد باب المطبخ.",
            hotline: "19019"
        }
      }
    }
  });

  // --- UI State ---
  const [view, setView] = useState<'home' | 'category'>('home');
  const [activeCategoryId, setActiveCategoryId] = useState<CategoryId | null>(null);
  
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isPointsOpen, setIsPointsOpen] = useState(false);
  const [showPromo, setShowPromo] = useState(false);

  // Initialize Data
  useEffect(() => {
    // 1. Products
    try {
        const storedProducts = localStorage.getItem('makanak_products');
        if (storedProducts) {
            setProducts(JSON.parse(storedProducts));
        } else {
            setProducts(PRODUCTS);
            localStorage.setItem('makanak_products', JSON.stringify(PRODUCTS));
        }
    } catch (e) {
        console.error("Error loading products", e);
        setProducts(PRODUCTS);
    }

    // 2. Categories
    try {
        const storedCategories = localStorage.getItem('makanak_categories');
        if (storedCategories) {
            setCategories(JSON.parse(storedCategories));
        } else {
            setCategories(INITIAL_CATEGORIES);
            localStorage.setItem('makanak_categories', JSON.stringify(INITIAL_CATEGORIES));
        }
    } catch (e) {
        console.error("Error loading categories", e);
        setCategories(INITIAL_CATEGORIES);
    }

    // 3. Settings
    try {
        const storedSettings = localStorage.getItem('makanak_settings');
        if (storedSettings) {
            const parsed = JSON.parse(storedSettings);
            // Merge deep to ensure new fields like paymentInfo are present if missing in old data
            setSettings(prev => ({ 
                ...prev, 
                ...parsed,
                pointsSystem: {
                    ...prev.pointsSystem,
                    ...parsed.pointsSystem,
                    redemptionValue: parsed.pointsSystem?.redemptionValue || prev.pointsSystem.redemptionValue
                },
                paymentInfo: parsed.paymentInfo || prev.paymentInfo 
            }));
        }
    } catch (e) {
        console.error("Error loading settings", e);
    }

    // 4. Staff/Drivers
    try {
        const storedStaff = localStorage.getItem('makanak_staff');
        if (storedStaff) {
            setStaff(JSON.parse(storedStaff));
        }
    } catch (e) {
        console.error("Error loading staff", e);
    }

    // 5. Suppliers (New)
    try {
        const storedSuppliers = localStorage.getItem('makanak_suppliers');
        if (storedSuppliers) {
            setSuppliers(JSON.parse(storedSuppliers));
        }
    } catch (e) {
        console.error("Error loading suppliers", e);
    }

    // Admin URL Check
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'true') {
        setShowAdminLogin(true);
    } else {
        const timer = setTimeout(() => {
          setShowPromo(true);
        }, 3000);
        return () => clearTimeout(timer);
    }
  }, []);

  // Filter products based on active category
  const activeCategoryData = categories.find(c => c.id === activeCategoryId);
  const displayedProducts = activeCategoryId 
    ? products.filter(p => p.category === activeCategoryId)
    : [];

  const handleSelectCategory = (id: CategoryId) => {
    // Check if category is locked
    const selectedCat = categories.find(c => c.id === id);
    if (selectedCat?.isLocked) {
        return; // Do nothing if locked
    }
    setActiveCategoryId(id);
    setView('category');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setView('home');
    setActiveCategoryId(null);
  };

  // Cart Logic
  const addToCart = (product: Product) => {
    if (product.stock <= 0) {
        alert('عذراً، نفذت الكمية من هذا المنتج.');
        return;
    }

    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
            alert(`عذراً، المتاح فقط ${product.stock} من هذا المنتج.`);
            return prev;
        }
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        if (newQty > item.stock) {
            alert(`عذراً، المتاح فقط ${item.stock} من هذا المنتج.`);
            return item;
        }
        return { ...item, quantity: Math.max(1, newQty) };
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleConfirmOrder = () => {
    // 1. Deduct Stock
    const updatedProducts = products.map(p => {
        const cartItem = cart.find(c => c.id === p.id);
        if (cartItem) {
            return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
        }
        return p;
    });

    // 2. Save Updated Products State & LocalStorage
    updateData('makanak_products', updatedProducts, setProducts);

    // 3. Clear Cart
    setCart([]);
    setIsCheckoutOpen(false);
  };

  // --- LOGIN HANDLER ---
  const handleLogin = () => {
      // 1. Check Master Admin
      if (adminUsername === 'karim' && adminPassword === 'karim123') {
          setCurrentUser({
            id: 'master_admin',
            name: 'Karim (Owner)',
            role: 'admin',
            username: 'karim',
            password: ''
          });
          setShowAdminLogin(false);
          setAdminUsername('');
          setAdminPassword('');
          return;
      }

      // 2. Check Staff List
      const foundStaff = staff.find(s => s.username === adminUsername && s.password === adminPassword);
      if (foundStaff) {
          setCurrentUser(foundStaff);
          setShowAdminLogin(false);
          setAdminUsername('');
          setAdminPassword('');
      } else {
          alert('بيانات الدخول غير صحيحة');
      }
  };

  // Generic Data Updaters
  const updateData = (key: string, data: any, setter: Function) => {
      setter(data);
      localStorage.setItem(key, JSON.stringify(data));
  };
  
  // Special handler for staff updates to use correct key
  const handleUpdateStaff = (newStaff: StaffMember[]) => {
      setStaff(newStaff);
      localStorage.setItem('makanak_staff', JSON.stringify(newStaff));
  }

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalAmount = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // --- VIEW ROUTING BASED ON ROLE ---
  if (currentUser) {
      if (currentUser.role === 'admin') {
          return (
            <AdminDashboard 
                products={products}
                categories={categories}
                drivers={staff} 
                settings={settings}
                suppliers={suppliers} 
                onUpdateProducts={(d) => updateData('makanak_products', d, setProducts)}
                onUpdateCategories={(d) => updateData('makanak_categories', d, setCategories)}
                onUpdateDrivers={handleUpdateStaff}
                onUpdateSettings={(d) => updateData('makanak_settings', d, setSettings)}
                onUpdateSuppliers={(d) => updateData('makanak_suppliers', d, setSuppliers)} 
                onLogout={() => setCurrentUser(null)}
            />
          );
      } else if (currentUser.role === 'driver') {
          return <DriverDashboard currentUser={currentUser} onLogout={() => setCurrentUser(null)} />;
      } else if (currentUser.role === 'cs') {
          return (
            <CSDashboard 
                currentUser={currentUser} 
                products={products}
                categories={categories}
                drivers={staff} 
                suppliers={suppliers} 
                onUpdateCategories={(d) => updateData('makanak_categories', d, setCategories)} 
                onUpdateDrivers={handleUpdateStaff} 
                onUpdateSuppliers={(d) => updateData('makanak_suppliers', d, setSuppliers)} 
                onLogout={() => setCurrentUser(null)} 
            />
          );
      } else if (currentUser.role === 'inventory') {
          return (
             <InventoryDashboard 
                currentUser={currentUser}
                products={products}
                categories={categories}
                onUpdateProduct={(d) => updateData('makanak_products', d, setProducts)}
                onLogout={() => setCurrentUser(null)}
             />
          );
      }
  }

  // --- STORE VIEW ---
  return (
    <div className="min-h-screen bg-transparent pb-0 font-sans selection:bg-emerald-100 flex flex-col">
      
      {/* Announcement Banner */}
      {settings.announcement && settings.announcement.active && (
        <div className="bg-orange-500 text-white text-center py-2 px-4 font-bold text-sm flex items-center justify-center gap-2 animate-fade-in shadow-md relative z-50">
           <BellRing className="w-4 h-4 animate-bounce" />
           {settings.announcement.message}
        </div>
      )}

      {/* Navigation Bar */}
      <nav className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-40 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div 
              className="flex items-center gap-3 cursor-pointer group" 
              onClick={handleBackToHome}
            >
              <div className="bg-gradient-to-tr from-emerald-600 to-emerald-400 p-2.5 rounded-xl shadow-lg shadow-emerald-200 group-hover:scale-105 transition-transform duration-300">
                <Store className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black text-gray-800 leading-none tracking-tight">مكانك</span>
                <span className="text-xs text-emerald-600 font-bold mt-0.5">سوق الجملة.. في بيتك</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
             {settings.pointsSystem.active && (
              <button 
                onClick={() => setIsPointsOpen(true)}
                className="flex items-center gap-2 px-3 py-2.5 bg-yellow-50 hover:bg-yellow-100 text-yellow-700 rounded-xl font-bold transition-colors border border-yellow-200"
              >
                <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                <span className="hidden md:inline">نقاطي</span>
              </button>
             )}

              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-3 bg-gray-50 hover:bg-emerald-50 rounded-2xl transition-all duration-300 group border border-gray-100 hover:border-emerald-200"
                aria-label="Open cart"
              >
                <ShoppingCart className="w-7 h-7 text-gray-600 group-hover:text-emerald-600 transition-colors" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full animate-bounce shadow-md border-2 border-white">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-grow w-full">
        {view === 'home' && (
          <div className="animate-fade-in">
            <Hero content={settings.content.hero} features={settings.content.features} />
            <JourneyMap content={settings.content.journey} />

            <div className="mt-4 mb-8 flex items-center justify-center relative">
               <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="w-full border-t border-gray-200/50"></div>
               </div>
               <div className="relative flex justify-center">
                  <span className="px-6 py-2 bg-white/80 backdrop-blur-sm text-2xl md:text-3xl font-black text-gray-800 rounded-full border border-gray-100 shadow-sm">
                    {settings.content.sections.categoriesTitle}
                  </span>
               </div>
            </div>
            <p className="text-center text-gray-500 mb-8 text-lg font-medium bg-white/50 inline-block px-4 py-1 rounded-full mx-auto backdrop-blur-sm">
                {settings.content.sections.categoriesSubtitle}
            </p>

            <CategoryGrid 
              onSelectCategory={handleSelectCategory} 
              products={products} 
              categories={categories}
            />

            <InfoSection content={settings.content.info} />
          </div>
        )}

        {view === 'category' && activeCategoryData && (
          <div className="py-8 animate-slide-up">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-white/95 backdrop-blur-sm p-6 rounded-[2rem] shadow-lg shadow-gray-100 border border-gray-50">
              <div className="flex items-center gap-4">
                <button 
                  onClick={handleBackToHome}
                  className="bg-gray-50 hover:bg-emerald-50 p-4 rounded-2xl transition-all duration-300 group border border-gray-100 hover:border-emerald-200"
                >
                  <ArrowRight className="w-6 h-6 text-gray-600 group-hover:text-emerald-600" />
                </button>
                <div>
                  <h2 className="text-3xl font-black text-gray-900 mb-1">{activeCategoryData.name}</h2>
                  <p className="text-gray-500 font-medium">نقاوة وجودة عالية - فرز أول</p>
                </div>
              </div>
              <div className={`hidden md:block px-6 py-3 rounded-2xl ${activeCategoryData.color.replace('text-', 'bg-').replace('100', '100')} bg-opacity-10 text-emerald-900 font-bold border border-current border-opacity-10`}>
                عدد المنتجات: {displayedProducts.length}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayedProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart} 
                />
              ))}
            </div>
            
            {displayedProducts.length === 0 && (
              <div className="text-center py-24 bg-white/80 backdrop-blur-sm rounded-3xl border-2 border-dashed border-gray-200">
                <p className="text-xl text-gray-400 font-bold">عذراً، البضاعة خلصت في القسم ده! 😅</p>
                <button onClick={handleBackToHome} className="mt-4 text-emerald-600 font-bold hover:underline">
                  شوفي باقي الأقسام
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer onAdminClick={() => setShowAdminLogin(true)} socialLinks={settings.socialMedia} />
      
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={handleCheckout}
      />
      
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cart}
        totalAmount={totalAmount}
        onConfirmOrder={handleConfirmOrder}
        pointsSettings={settings.pointsSystem}
        paymentSettings={settings.paymentInfo} // PASSING PAYMENT INFO
      />

      <PointsModal 
        isOpen={isPointsOpen}
        onClose={() => setIsPointsOpen(false)}
        pointsValue={settings.pointsSystem.value}
      />

      {showPromo && !showAdminLogin && settings.promo.isActive && <PromoModal onClose={() => setShowPromo(false)} content={settings.promo} />}

      {/* Login Modal */}
      {showAdminLogin && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md" onClick={() => setShowAdminLogin(false)}>
              <div className="bg-white p-8 rounded-2xl max-w-sm w-full text-center space-y-4 shadow-2xl animate-slide-up" onClick={(e) => e.stopPropagation()}>
                  <h3 className="text-xl font-bold text-gray-800">تسجيل دخول فريق العمل</h3>
                  <div className="space-y-3">
                    <input 
                        type="text" 
                        placeholder="اسم المستخدم" 
                        className="w-full text-right p-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 outline-none transition-all"
                        value={adminUsername}
                        onChange={(e) => setAdminUsername(e.target.value)}
                    />
                    <input 
                        type="password" 
                        placeholder="كلمة المرور" 
                        className="w-full text-right p-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 outline-none transition-all"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                    />
                  </div>
                  <button onClick={handleLogin} className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all">
                      دخول
                  </button>
                  <button onClick={() => setShowAdminLogin(false)} className="text-sm text-gray-400 hover:text-gray-600 font-medium">
                      إلغاء
                  </button>
              </div>
          </div>
      )}
    </div>
  );
}

export default App;
