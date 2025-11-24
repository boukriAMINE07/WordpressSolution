import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ShoppingCart, TrendingUp, Star, MapPin, Package } from "lucide-react";

const MERCHANTS_INFO = [
  { id: 1, name: "TechCorp Electronics", location: "Silicon Valley, CA", rating: 4.8, products: 245, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop", sales: 15420, avgOrderValue: 245 },
  { id: 2, name: "FashionHub Boutique", location: "New York, NY", rating: 4.7, products: 189, image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=300&fit=crop", sales: 12340, avgOrderValue: 165 },
  { id: 3, name: "HomeGoods Store", location: "Los Angeles, CA", rating: 4.6, products: 512, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", sales: 18920, avgOrderValue: 320 },
  { id: 4, name: "FoodMart Organic", location: "Portland, OR", rating: 4.9, products: 178, image: "https://images.unsplash.com/photo-1554224311-beee415c201f?w=400&h=300&fit=crop", sales: 9870, avgOrderValue: 85 },
  { id: 5, name: "BeautyPro Cosmetics", location: "Miami, FL", rating: 4.5, products: 341, image: "https://images.unsplash.com/photo-1596462502278-af3e5667dd70?w=400&h=300&fit=crop", sales: 21340, avgOrderValue: 190 },
  { id: 6, name: "SportGear Pro", location: "Denver, CO", rating: 4.8, products: 267, image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop", sales: 16780, avgOrderValue: 275 },
];

export default function MerchantsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild className="gap-2">
              <a href="/">
                <ArrowLeft className="w-4 h-4" /> Back
              </a>
            </Button>
            <h1 className="text-2xl font-semibold">Featured Merchants</h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h2 className="text-4xl font-semibold mb-4">Trusted Sellers</h2>
          <p className="text-lg text-muted-foreground">Discover verified merchants offering quality products and excellent service</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MERCHANTS_INFO.map((merchant) => (
            <Card key={merchant.id} className="hover-elevate transition-all overflow-hidden" data-testid={`merchant-card-${merchant.id}`}>
              <div className="relative h-48 bg-muted overflow-hidden">
                <img 
                  src={merchant.image}
                  alt={merchant.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{merchant.name}</CardTitle>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-2">
                      <MapPin className="w-4 h-4" />
                      {merchant.location}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded whitespace-nowrap">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-sm">{merchant.rating}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Products</p>
                    <p className="font-semibold flex items-center gap-1">
                      <Package className="w-4 h-4" />
                      {merchant.products}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Sales</p>
                    <p className="font-semibold flex items-center gap-1">
                      <ShoppingCart className="w-4 h-4" />
                      {merchant.sales}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Avg Order</p>
                    <p className="font-semibold flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      ${merchant.avgOrderValue}
                    </p>
                  </div>
                </div>
                <Badge variant="outline" className="w-full justify-center">
                  Visit Shop
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
