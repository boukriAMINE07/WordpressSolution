export const translations = {
  FR: {
    // Common
    home: "Accueil",
    dashboard: "Tableau de bord",
    products: "Produits",
    orders: "Commandes",
    messages: "Messages",
    settings: "Paramètres",
    logout: "Déconnexion",
    login: "Connexion",
    signup: "S'inscrire",
    search: "Rechercher",
    cancel: "Annuler",
    save: "Enregistrer",
    delete: "Supprimer",
    edit: "Modifier",
    add: "Ajouter",
    close: "Fermer",
    loading: "Chargement...",
    error: "Erreur",
    success: "Succès",
    
    // Navigation
    suppliers: "Fournisseurs",
    merchants: "Commerçants",
    drivers: "Livreurs",
    customers: "Clients",
    support: "Support",
    backoffice: "Bureau",
    
    // Pages
    myProducts: "Mes produits",
    myOrders: "Mes commandes",
    shop: "Boutique",
    catalog: "Catalogue",
    deliveries: "Livraisons",
    tickets: "Tickets",
    reviews: "Avis",
    
    // Buttons
    addProduct: "Ajouter un produit",
    createProduct: "Créer un produit",
    saveProduct: "Enregistrer le produit",
    deleteProduct: "Supprimer le produit",
    editProduct: "Modifier le produit",
    selectRole: "Sélectionner le rôle",
    supplier: "Fournisseur",
    merchant: "Commerçant",
    deliveryDriver: "Livreur",
    customer: "Client",
    supportTeam: "Équipe Support",
    
    // Forms
    productName: "Nom du produit",
    productPrice: "Prix",
    productStock: "Stock",
    productDescription: "Description",
    email: "Email",
    password: "Mot de passe",
    
    // Messages
    noProducts: "Aucun produit",
    noOrders: "Aucune commande",
    noMessages: "Aucun message",
    createFirstProduct: "Créez votre premier produit pour commencer",
  },
  ENG: {
    // Common
    home: "Home",
    dashboard: "Dashboard",
    products: "Products",
    orders: "Orders",
    messages: "Messages",
    settings: "Settings",
    logout: "Logout",
    login: "Login",
    signup: "Sign Up",
    search: "Search",
    cancel: "Cancel",
    save: "Save",
    delete: "Delete",
    edit: "Edit",
    add: "Add",
    close: "Close",
    loading: "Loading...",
    error: "Error",
    success: "Success",
    
    // Navigation
    suppliers: "Suppliers",
    merchants: "Merchants",
    drivers: "Drivers",
    customers: "Customers",
    support: "Support",
    backoffice: "Backoffice",
    
    // Pages
    myProducts: "My Products",
    myOrders: "My Orders",
    shop: "Shop",
    catalog: "Catalog",
    deliveries: "Deliveries",
    tickets: "Tickets",
    reviews: "Reviews",
    
    // Buttons
    addProduct: "Add Product",
    createProduct: "Create Product",
    saveProduct: "Save Product",
    deleteProduct: "Delete Product",
    editProduct: "Edit Product",
    selectRole: "Select Role",
    supplier: "Supplier",
    merchant: "Merchant",
    deliveryDriver: "Delivery Driver",
    customer: "Customer",
    supportTeam: "Support Team",
    
    // Forms
    productName: "Product Name",
    productPrice: "Price",
    productStock: "Stock",
    productDescription: "Description",
    email: "Email",
    password: "Password",
    
    // Messages
    noProducts: "No products",
    noOrders: "No orders",
    noMessages: "No messages",
    createFirstProduct: "Create your first product to get started",
  },
  AR: {
    // Common
    home: "الرئيسية",
    dashboard: "لوحة التحكم",
    products: "المنتجات",
    orders: "الطلبات",
    messages: "الرسائل",
    settings: "الإعدادات",
    logout: "تسجيل الخروج",
    login: "تسجيل الدخول",
    signup: "إنشاء حساب",
    search: "بحث",
    cancel: "إلغاء",
    save: "حفظ",
    delete: "حذف",
    edit: "تعديل",
    add: "إضافة",
    close: "إغلاق",
    loading: "جاري التحميل...",
    error: "خطأ",
    success: "نجاح",
    
    // Navigation
    suppliers: "الموردون",
    merchants: "التجار",
    drivers: "السائقون",
    customers: "العملاء",
    support: "الدعم",
    backoffice: "المكتب الخلفي",
    
    // Pages
    myProducts: "منتجاتي",
    myOrders: "طلباتي",
    shop: "متجر",
    catalog: "كتالوج",
    deliveries: "التسليمات",
    tickets: "التذاكر",
    reviews: "التقييمات",
    
    // Buttons
    addProduct: "إضافة منتج",
    createProduct: "إنشاء منتج",
    saveProduct: "حفظ المنتج",
    deleteProduct: "حذف المنتج",
    editProduct: "تعديل المنتج",
    selectRole: "اختر الدور",
    supplier: "المورد",
    merchant: "التاجر",
    deliveryDriver: "السائق",
    customer: "العميل",
    supportTeam: "فريق الدعم",
    
    // Forms
    productName: "اسم المنتج",
    productPrice: "السعر",
    productStock: "المخزون",
    productDescription: "الوصف",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    
    // Messages
    noProducts: "لا توجد منتجات",
    noOrders: "لا توجد طلبات",
    noMessages: "لا توجد رسائل",
    createFirstProduct: "أنشئ منتجك الأول للبدء",
  },
} as const;

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.FR;
