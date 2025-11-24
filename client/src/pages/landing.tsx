import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, ShoppingCart, Truck, Users, MessageSquare, Star, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Zap, TrendingUp, MapPin, ShieldCheck } from "lucide-react";
import { useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "@/components/language-switcher";

const CATEGORIES = [
  { id: "all", name: "All Categories" },
  { id: "electronics", name: "Electronics" },
  { id: "fashion", name: "Fashion" },
  { id: "home", name: "Home & Garden" },
  { id: "food", name: "Food & Beverages" },
  { id: "beauty", name: "Beauty & Health" },
];

const SAMPLE_PRODUCTS = [
  { id: 1, name: "Wireless Headphones", price: 89.99, category: "electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop", supplier: "TechCorp", rating: 4.5, reviews: 234, stock: 45, shipping: "free" },
  { id: 2, name: "Premium Denim Jacket", price: 129.99, category: "fashion", image: "https://images.unsplash.com/photo-1591047990852-258a0edad6f9?w=300&h=300&fit=crop", supplier: "FashionHub", rating: 4.8, reviews: 512, stock: 28, shipping: "paid" },
  { id: 3, name: "Coffee Maker", price: 45.99, category: "home", image: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=300&h=300&fit=crop", supplier: "HomeGoods", rating: 4.3, reviews: 189, stock: 67, shipping: "free" },
  { id: 4, name: "Organic Coffee Beans", price: 15.99, category: "food", image: "https://images.unsplash.com/photo-1447933601403-0c6688e566e2?w=300&h=300&fit=crop", supplier: "FoodMart", rating: 4.7, reviews: 423, stock: 156, shipping: "free" },
  { id: 5, name: "Skincare Set", price: 79.99, category: "beauty", image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop", supplier: "BeautyPro", rating: 4.6, reviews: 678, stock: 39, shipping: "free" },
  { id: 6, name: "Smart Watch", price: 199.99, category: "electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop", supplier: "TechCorp", rating: 4.9, reviews: 891, stock: 22, shipping: "free" },
  { id: 7, name: "Yoga Mat", price: 34.99, category: "home", image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=300&h=300&fit=crop", supplier: "HomeGoods", rating: 4.4, reviews: 267, stock: 89, shipping: "free" },
  { id: 8, name: "Running Shoes", price: 119.99, category: "fashion", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop", supplier: "SportGear", rating: 4.7, reviews: 445, stock: 51, shipping: "paid" },
];

const MERCHANTS = [
  { id: 1, name: "TechCorp Electronics", location: "Silicon Valley, CA", rating: 4.8, products: 245, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop" },
  { id: 2, name: "FashionHub Boutique", location: "New York, NY", rating: 4.7, products: 189, image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=300&fit=crop" },
  { id: 3, name: "HomeGoods Store", location: "Los Angeles, CA", rating: 4.6, products: 512, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop" },
  { id: 4, name: "FoodMart Organic", location: "Portland, OR", rating: 4.9, products: 178, image: "https://images.unsplash.com/photo-1554224311-beee415c201f?w=400&h=300&fit=crop" },
  { id: 5, name: "BeautyPro Cosmetics", location: "Miami, FL", rating: 4.5, products: 341, image: "https://images.unsplash.com/photo-1596462502278-af3e5667dd70?w=400&h=300&fit=crop" },
  { id: 6, name: "SportGear Pro", location: "Denver, CO", rating: 4.8, products: 267, image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop" },
];

const FEATURES = [
  { 
    icon: Package, 
    title: "Suppliers", 
    desc: "Manage your product catalog, track inventory, and fulfill orders from suppliers.",
    points: ["Product catalog management", "Real-time inventory tracking", "Multi-merchant fulfillment"]
  },
  { 
    icon: ShoppingCart, 
    title: "Merchants", 
    desc: "Curate products from suppliers, run your storefront, and manage customers.",
    points: ["Storefront management", "Supplier product curation", "Order processing"]
  },
  { 
    icon: Truck, 
    title: "Delivery Drivers", 
    desc: "View assigned deliveries, optimize routes, update status in real-time, and capture proof of delivery.",
    points: ["Delivery tracking", "Route optimization", "Proof of delivery"]
  },
  { 
    icon: Users, 
    title: "Customers", 
    desc: "Browse products, place orders, track deliveries in real-time, and rate.",
    points: ["Product discovery", "Order tracking", "Ratings & reviews"]
  },
  { 
    icon: MessageSquare, 
    title: "Support Team", 
    desc: "Manage tickets, resolve disputes, and provide excellent support across.",
    points: ["Ticket management", "Dispute resolution", "Multi-channel support"]
  },
  { 
    icon: Star, 
    title: "Reviews & Ratings", 
    desc: "Build trust with comprehensive reviews for products, merchants, and delivery experiences.",
    points: ["Product reviews", "Merchant ratings", "Delivery feedback"]
  },
];

export default function Landing() {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const sliderRef = useRef(null);
  const [scrollPos, setScrollPos] = useState(0);

  const filteredProducts = selectedCategory === "all" 
    ? SAMPLE_PRODUCTS 
    : SAMPLE_PRODUCTS.filter(p => p.category === selectedCategory);

  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 420;
      sliderRef.current.scrollBy({ 
        left: direction === "left" ? -scrollAmount : scrollAmount, 
        behavior: "smooth" 
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Package className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-semibold">{t('landing.title')}</h1>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <Button asChild data-testid="button-login">
              <a href="/">{t('landing.dashboard')}</a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section with Image */}
      <section className="relative overflow-hidden py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">{t('landing.trustedBy')}</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-semibold text-foreground mb-6 leading-tight">
                {t('landing.heroTitle')}
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {t('landing.heroDesc')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild data-testid="button-get-started" className="gap-2">
                  <a href="/">{t('buttons.getStarted')} <ArrowRight className="w-4 h-4" /></a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="#products">{t('buttons.browseProducts')}</a>
                </Button>
              </div>
            </div>

            {/* Right: Image */}
            <div className="relative hidden md:block">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl blur-2xl" />
              <img 
                src="https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=600&fit=crop"
                alt="E-commerce shopping"
                className="relative w-full h-auto rounded-2xl shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="max-w-7xl mx-auto px-6 py-20 border-b">
        <div className="mb-12">
          <h3 className="text-4xl font-semibold text-foreground mb-2">{t('landing.featuredProducts')}</h3>
          <p className="text-lg text-muted-foreground mb-8">{t('landing.discoverProducts')}</p>
          
          {/* Category Filter */}
          <div className="flex gap-3 overflow-x-auto pb-4" data-testid="category-filters">
            {CATEGORIES.map((cat) => (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat.id)}
                data-testid={`filter-category-${cat.id}`}
              >
                {cat.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="hover-elevate overflow-hidden transition-all flex flex-col" data-testid={`product-card-${product.id}`}>
              <div className="relative overflow-hidden h-48 bg-muted">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  <Badge variant="secondary" data-testid={`product-category-${product.id}`}>
                    {CATEGORIES.find(c => c.id === product.category)?.name}
                  </Badge>
                  {product.shipping === "free" && (
                    <Badge className="bg-green-600 hover:bg-green-700">Free Shipping</Badge>
                  )}
                </div>
              </div>

              <CardHeader className="pb-3">
                <CardTitle className="text-lg line-clamp-2">{product.name}</CardTitle>
                <CardDescription className="text-xs flex items-center gap-1 mt-1">
                  <ShieldCheck className="w-3 h-3" />
                  {product.supplier}
                </CardDescription>
              </CardHeader>

              <div className="px-6 pb-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">${product.price}</span>
                  <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold">{product.rating}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{product.reviews} reviews</span>
                  <span className="flex items-center gap-1">
                    <Zap className="w-3 h-3 text-orange-500" />
                    {product.stock} in stock
                  </span>
                </div>

                <div className="pt-1 pb-2">
                  <div className="w-full bg-muted rounded-full h-1.5">
                    <div 
                      className="bg-green-500 h-1.5 rounded-full" 
                      style={{ width: `${Math.min(product.stock / 100 * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="px-6 pb-4 mt-auto">
                <Button className="w-full" size="sm" asChild>
                  <a href={`/product/${product.id}`} data-testid={`button-view-details-${product.id}`}>View Details</a>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Merchants Slider Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-b">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h3 className="text-4xl font-semibold text-foreground mb-2">{t('landing.featuredMerchants')}</h3>
            <p className="text-lg text-muted-foreground">{t('landing.exploreMerchants')}</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("left")}
              data-testid="button-scroll-merchants-left"
              className="hidden md:flex"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("right")}
              data-testid="button-scroll-merchants-right"
              className="hidden md:flex"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Slider */}
        <div className="relative">
          <div 
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory hide-scrollbar"
            style={{ scrollBehavior: 'smooth', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {MERCHANTS.map((merchant) => (
              <Card 
                key={merchant.id} 
                className="flex-shrink-0 w-96 hover-elevate overflow-hidden transition-all snap-center" 
                data-testid={`merchant-card-${merchant.id}`}
              >
                <div className="relative overflow-hidden h-40 bg-muted">
                  <img 
                    src={merchant.image}
                    alt={merchant.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{merchant.name}</CardTitle>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mt-2">
                        <MapPin className="w-4 h-4" />
                        {merchant.location}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded whitespace-nowrap">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-sm">{merchant.rating}</span>
                    </div>
                  </div>
                </CardHeader>
                <div className="px-6 pb-4 space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{merchant.products} {t('landing.productsText')}</span>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {t('landing.popular')}
                    </Badge>
                  </div>
                  <Button className="w-full" size="sm" asChild>
                    <a href={`/merchant/${merchant.id}`} data-testid={`button-visit-shop-${merchant.id}`}>{t('landing.visitShop')}</a>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Mobile hint */}
        <p className="text-xs text-muted-foreground text-center mt-4 md:hidden">{t('landing.swipeToSeeMore')}</p>
      </section>

      {/* Features Grid - Now with clickable links */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20 border-b">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-semibold text-foreground mb-4">{t('landing.features')}</h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('landing.whyChooseUs')}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => {
            let href = "/";
            if (feature.title === "Merchants") href = "/merchants";
            else if (feature.title === "Delivery Drivers") href = "/drivers";
            else if (feature.title === "Reviews & Ratings") href = "/reviews-ratings";
            
            return (
            <Button
              key={i}
              variant="ghost"
              asChild
              className="h-auto p-0 hover:no-default-hover-elevate"
              data-testid={`feature-card-${i}`}
            >
              <a href={href}>
                <Card className="w-full hover-elevate transition-all cursor-pointer h-full">
                  <CardHeader className="pb-0">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <feature.icon className="w-7 h-7 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-left mb-2">{feature.title}</CardTitle>
                  </CardHeader>
                  <div className="px-6 pb-6 space-y-3">
                    <p className="text-xs text-muted-foreground leading-relaxed">{feature.desc}</p>
                    <div className="space-y-2">
                      {feature.points.map((point, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5 flex-shrink-0">
                            <div className="w-2 h-2 rounded-full bg-primary" />
                          </div>
                          <span className="text-sm text-foreground/80">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </a>
            </Button>
            );
          })}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-card border-y py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-4xl font-semibold text-center mb-16">{t('landing.whyChooseMarketHub')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              {[
                { title: t('landing.realTimeTracking'), desc: t('landing.monitorOrdersDeliveries') },
                { title: t('landing.dualOrderWorkflows'), desc: t('landing.supportBtoBandBtoCProcessing') },
                { title: t('landing.builtInPayments'), desc: t('landing.paypalIntegration') }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">{item.title}</h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-6">
              {[
                { title: t('landing.internalMessaging'), desc: t('landing.communicateSeamlessly') },
                { title: t('landing.customerSupport'), desc: t('landing.dedicatedTicketSystem') },
                { title: t('landing.analyticsInsights'), desc: t('landing.dataAndDecisions') }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">{item.title}</h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h3 className="text-4xl font-semibold mb-6">{t('landing.readyToTransform')}</h3>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
          {t('landing.joinThousands')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild data-testid="button-cta-login" className="gap-2">
            <a href="/">{t('landing.startYourJourney')} <ArrowRight className="w-4 h-4" /></a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#products">{t('landing.exploreProducts')}</a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/50 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">{t('landing.title')}</h4>
              <p className="text-sm text-muted-foreground">{t('landing.completeEcommerceEcosystem')}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm">{t('landing.product')}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground transition">{t('landing.features')}</a></li>
                <li><a href="#products" className="hover:text-foreground transition">{t('common.products')}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm">{t('landing.company')}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">{t('landing.about')}</a></li>
                <li><a href="#" className="hover:text-foreground transition">{t('landing.blog')}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm">{t('landing.legal')}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">{t('landing.privacy')}</a></li>
                <li><a href="#" className="hover:text-foreground transition">{t('landing.terms')}</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 text-center text-sm text-muted-foreground">
            <p>{t('landing.allRightsReserved')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
