import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocation } from "wouter";
import { ArrowLeft, Star, MapPin, Package } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const MERCHANTS = [
  { id: 1, name: "TechCorp Electronics", location: "Silicon Valley, CA", rating: 4.8, products: 245, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop" },
  { id: 2, name: "FashionHub Boutique", location: "New York, NY", rating: 4.7, products: 189, image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=300&fit=crop" },
  { id: 3, name: "HomeGoods Store", location: "Los Angeles, CA", rating: 4.6, products: 512, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop" },
  { id: 4, name: "FoodMart Organic", location: "Portland, OR", rating: 4.9, products: 178, image: "https://images.unsplash.com/photo-1554224311-beee415c201f?w=400&h=300&fit=crop" },
  { id: 5, name: "BeautyPro Cosmetics", location: "Miami, FL", rating: 4.5, products: 341, image: "https://images.unsplash.com/photo-1596462502278-af3e5667dd70?w=400&h=300&fit=crop" },
  { id: 6, name: "SportGear Pro", location: "Denver, CO", rating: 4.8, products: 267, image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop" },
];

const SAMPLE_PRODUCTS = [
  { id: 1, name: "Wireless Headphones", price: 89.99, category: "electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop", supplier: "TechCorp", rating: 4.5, reviews: 234, stock: 45, shipping: "free", merchantId: 1 },
  { id: 2, name: "Premium Denim Jacket", price: 129.99, category: "fashion", image: "https://images.unsplash.com/photo-1591047990852-258a0edad6f9?w=300&h=300&fit=crop", supplier: "FashionHub", rating: 4.8, reviews: 512, stock: 28, shipping: "paid", merchantId: 2 },
  { id: 3, name: "Coffee Maker", price: 45.99, category: "home", image: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=300&h=300&fit=crop", supplier: "HomeGoods", rating: 4.3, reviews: 189, stock: 67, shipping: "free", merchantId: 3 },
  { id: 4, name: "Organic Coffee Beans", price: 15.99, category: "food", image: "https://images.unsplash.com/photo-1447933601403-0c6688e566e2?w=300&h=300&fit=crop", supplier: "FoodMart", rating: 4.7, reviews: 423, stock: 156, shipping: "free", merchantId: 4 },
  { id: 5, name: "Skincare Set", price: 79.99, category: "beauty", image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop", supplier: "BeautyPro", rating: 4.6, reviews: 678, stock: 39, shipping: "free", merchantId: 5 },
  { id: 6, name: "Smart Watch", price: 199.99, category: "electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop", supplier: "TechCorp", rating: 4.9, reviews: 891, stock: 22, shipping: "free", merchantId: 1 },
];

export default function MerchantShop() {
  const [location, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();
  
  const merchantId = parseInt(location.split('/').pop() || '1');
  const merchant = MERCHANTS.find(m => m.id === merchantId);
  const products = SAMPLE_PRODUCTS.filter(p => p.merchantId === merchantId);

  if (!merchant) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-3xl font-semibold mb-4">Merchant Not Found</h1>
          <Button asChild>
            <a href="/" className="gap-2"><ArrowLeft className="w-4 h-4" /> Back to Home</a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Button variant="ghost" size="sm" asChild className="gap-2">
            <a href="/" data-testid="button-back"><ArrowLeft className="w-4 h-4" /> Back</a>
          </Button>
          <div className="text-sm text-muted-foreground">Merchant Shop</div>
          {isAuthenticated && (
            <Button asChild>
              <a href="/api/login">Dashboard</a>
            </Button>
          )}
        </div>
      </header>

      {/* Merchant Banner */}
      <div className="bg-gradient-to-r from-primary/10 to-primary/5 border-b">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
            <img 
              src={merchant.image} 
              alt={merchant.name}
              className="w-32 h-32 rounded-lg object-cover shadow-lg"
            />
            <div className="flex-1">
              <h1 className="text-4xl font-semibold mb-2" data-testid={`merchant-name-${merchant.id}`}>{merchant.name}</h1>
              <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{merchant.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{merchant.rating}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{merchant.products} products</span>
                </div>
              </div>
              <Badge variant="outline" className="bg-primary/10">Verified Merchant</Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold mb-8">Shop Products</h2>
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No products available from this merchant</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Button key={product.id} variant="ghost" asChild className="h-auto p-0">
                <a href={`/product/${product.id}`} data-testid={`product-card-${product.id}`}>
                  <Card className="w-full hover-elevate overflow-hidden transition-all flex flex-col">
                    <div className="relative overflow-hidden h-48 bg-muted">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>

                    <CardContent className="p-4 flex-1 flex flex-col">
                      <p className="font-medium line-clamp-2 mb-2">{product.name}</p>
                      <p className="text-sm text-muted-foreground mb-4">Stock: {product.stock}</p>
                      
                      <div className="mt-auto space-y-3">
                        <div className="flex items-center justify-between">
                          <p className="text-lg font-bold text-primary">${product.price}</p>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-xs text-muted-foreground">{product.rating}</span>
                          </div>
                        </div>
                        {product.shipping === "free" && (
                          <Badge variant="secondary" className="text-xs w-full justify-center">Free Shipping</Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </a>
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
