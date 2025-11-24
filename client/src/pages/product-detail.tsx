import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocation } from "wouter";
import { ShoppingCart, ArrowLeft, Star, Truck, Shield, ZoomIn, X } from "lucide-react";
import { useState } from "react";

const SAMPLE_PRODUCTS = [
  { id: 1, name: "Wireless Headphones", price: 89.99, category: "electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop", images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop"], supplier: "TechCorp", rating: 4.5, reviews: 234, stock: 45, shipping: "free", description: "Premium wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals." },
  { id: 2, name: "Premium Denim Jacket", price: 129.99, category: "fashion", image: "https://images.unsplash.com/photo-1591047990852-258a0edad6f9?w=500&h=500&fit=crop", images: ["https://images.unsplash.com/photo-1591047990852-258a0edad6f9?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1578932750294-708ed64d62f9?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1551215287-91d566eae7d3?w=500&h=500&fit=crop"], supplier: "FashionHub", rating: 4.8, reviews: 512, stock: 28, shipping: "paid", description: "Timeless denim jacket made with premium quality fabric. Classic style that works with any outfit.", sizes: ["XS", "S", "M", "L", "XL", "XXL"] },
  { id: 3, name: "Coffee Maker", price: 45.99, category: "home", image: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=500&h=500&fit=crop", images: ["https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1517495296418-8d49f30f1e4e?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1497935586351-b67a49e8b986?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1559056169-641a0ac8b3f4?w=500&h=500&fit=crop"], supplier: "HomeGoods", rating: 4.3, reviews: 189, stock: 67, shipping: "free", description: "Automatic coffee maker with programmable timer. Brews up to 12 cups of fresh coffee." },
  { id: 4, name: "Organic Coffee Beans", price: 15.99, category: "food", image: "https://images.unsplash.com/photo-1447933601403-0c6688e566e2?w=500&h=500&fit=crop", images: ["https://images.unsplash.com/photo-1447933601403-0c6688e566e2?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1559621821-4d2e9c0e10c9?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1448432191519-225b6df55f24?w=500&h=500&fit=crop"], supplier: "FoodMart", rating: 4.7, reviews: 423, stock: 156, shipping: "free", description: "100% organic, sustainably sourced coffee beans. Medium roast with rich, smooth flavor." },
  { id: 5, name: "Skincare Set", price: 79.99, category: "beauty", image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop", images: ["https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1556743355-f4d4e30f8ed2?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1610685870290-63c96c6a20e5?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1596789272024-9d87e91a29cf?w=500&h=500&fit=crop"], supplier: "BeautyPro", rating: 4.6, reviews: 678, stock: 39, shipping: "free", description: "Complete skincare set with cleanser, toner, and moisturizer. All natural ingredients." },
  { id: 6, name: "Smart Watch", price: 199.99, category: "electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop", images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1508685096489-7aaad60d69d5?w=500&h=500&fit=crop"], supplier: "TechCorp", rating: 4.9, reviews: 891, stock: 22, shipping: "free", description: "Advanced smartwatch with fitness tracking, heart rate monitor, and 7-day battery." },
  { id: 7, name: "Yoga Mat", price: 34.99, category: "home", image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop", images: ["https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1506241213104-dee6e0696d44?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop"], supplier: "HomeGoods", rating: 4.4, reviews: 267, stock: 89, shipping: "free", description: "Non-slip yoga mat with carrying strap. Perfect for yoga, pilates, and exercise." },
  { id: 8, name: "Running Shoes", price: 119.99, category: "fashion", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop", images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1542332213-31467f8ec88e?w=500&h=500&fit=crop", "https://images.unsplash.com/photo-1505272335684-cf1b0fb4c3f7?w=500&h=500&fit=crop"], supplier: "SportGear", rating: 4.7, reviews: 445, stock: 51, shipping: "paid", description: "Professional running shoes with superior cushioning and support. Ideal for runners.", sizes: ["6", "7", "8", "9", "10", "11", "12", "13"] },
];

export default function ProductDetail() {
  const [location] = useLocation();
  const [selectedImage, setSelectedImage] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string>("");
  
  const productId = parseInt(location.split('/').pop() || '1');
  const product = SAMPLE_PRODUCTS.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-3xl font-semibold mb-4">Product Not Found</h1>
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
          <div className="text-sm text-muted-foreground">Product Details</div>
          <div className="w-20" />
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left: Image & Gallery */}
          <div className="md:col-span-1">
            {/* Main Image */}
            <div className="relative rounded-lg overflow-hidden bg-muted h-96 cursor-zoom-in group" onClick={() => setZoomOpen(true)}>
              <img 
                src={product.images?.[selectedImage] || product.image} 
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                data-testid={`product-image-${product.id}`}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <ZoomIn className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Thumbnails */}
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2 mt-4">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative rounded-md overflow-hidden h-20 transition-all ${selectedImage === idx ? 'ring-2 ring-primary' : 'ring-1 ring-border hover:ring-primary'}`}
                    data-testid={`thumbnail-${idx}`}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details */}
          <div className="md:col-span-2 space-y-6">
            {/* Title & Category */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="secondary">{product.category}</Badge>
                <Badge variant="outline" className="bg-green-50 text-green-800 border-green-200">In Stock</Badge>
              </div>
              <h1 className="text-5xl font-bold mb-3" data-testid={`product-title-${product.id}`}>{product.name}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            {/* Rating & Reviews */}
            <div className="flex items-center gap-6 pb-6 border-b">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                  ))}
                </div>
                <span className="text-lg font-bold">{product.rating}/5</span>
              </div>
              <div className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{product.reviews}</span> verified reviews
              </div>
            </div>

            {/* Price Section */}
            <div className="bg-card rounded-lg p-6 space-y-4">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Price</p>
                <p className="text-5xl font-bold text-primary" data-testid={`product-price-${product.id}`}>${product.price}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Stock</p>
                  <p className="text-2xl font-bold" data-testid={`product-stock-${product.id}`}>{product.stock}</p>
                  <p className="text-xs text-muted-foreground">units available</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Supplier</p>
                  <p className="text-lg font-semibold">{product.supplier}</p>
                </div>
              </div>

              {/* Size Selection for Clothing */}
              {(product as any).sizes && (
                <div className="pt-4 border-t">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-3">Size</p>
                  <div className="flex flex-wrap gap-2">
                    {(product as any).sizes.map((size: string) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 rounded-md border-2 transition-all ${selectedSize === size ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary'}`}
                        data-testid={`size-${size}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selection */}
              <div className="pt-4 border-t">
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-3">Quantity</p>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 rounded-md border hover:bg-muted transition-colors"
                    data-testid="button-qty-decrease"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1)))}
                    className="w-16 text-center border rounded-md py-2"
                    data-testid="input-quantity"
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-3 py-2 rounded-md border hover:bg-muted transition-colors"
                    data-testid="button-qty-increase"
                  >
                    +
                  </button>
                  <span className="text-sm text-muted-foreground ml-auto">{product.stock} in stock</span>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-3 border-t border-b py-6">
              <h3 className="font-semibold text-lg">Key Features</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-medium">{product.shipping === "free" ? "Free Shipping" : "Paid Shipping"}</p>
                    <p className="text-sm text-muted-foreground">{product.shipping === "free" ? "Included with order" : "Shipping cost calculated at checkout"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-medium">Verified Seller</p>
                    <p className="text-sm text-muted-foreground">Trusted seller with excellent ratings</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <Button size="lg" className="w-full h-12 text-base gap-2" asChild data-testid={`button-add-to-cart-${product.id}`}>
              <a href="/">
                <ShoppingCart className="w-5 h-5" />
                Add to Cart & Checkout
              </a>
            </Button>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-20 border-t pt-12">
          <h2 className="text-2xl font-semibold mb-8">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SAMPLE_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4).map((relatedProduct) => (
              <Button key={relatedProduct.id} variant="ghost" asChild className="h-auto p-0">
                <a href={`/product/${relatedProduct.id}`} data-testid={`related-product-card-${relatedProduct.id}`}>
                  <Card className="w-full hover-elevate transition-all overflow-hidden">
                    <img 
                      src={relatedProduct.image} 
                      alt={relatedProduct.name}
                      className="w-full h-48 object-cover"
                    />
                    <CardContent className="p-4">
                      <p className="font-medium line-clamp-2 mb-2">{relatedProduct.name}</p>
                      <p className="text-sm font-bold text-primary">${relatedProduct.price}</p>
                      <div className="flex items-center gap-1 mt-2">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs text-muted-foreground">{relatedProduct.rating}</span>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Zoom Modal */}
      {zoomOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center" onClick={() => setZoomOpen(false)}>
          <div className="relative w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setZoomOpen(false)}
              className="absolute top-4 right-4 z-50 p-2 hover:bg-white/10 rounded-lg transition-colors"
              data-testid="button-close-zoom"
            >
              <X className="w-8 h-8 text-white" />
            </button>
            <img 
              src={product.images?.[selectedImage] || product.image}
              alt="Zoomed view"
              className="max-w-4xl max-h-screen object-contain"
            />
            
            {/* Navigation Dots */}
            {product.images && product.images.length > 1 && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {product.images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${selectedImage === idx ? 'bg-white w-8' : 'bg-white/50'}`}
                    data-testid={`zoom-dot-${idx}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
