import { useQuery } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, ArrowLeft, ShoppingCart, Package, Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useState } from "react";

export default function ProductDetail() {
  const { id } = useParams();
  const [, navigate] = useLocation();
  const { t } = useTranslation();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  const { data: product, isLoading, error } = useQuery({
    queryKey: [`/api/products/${id}`],
    queryFn: async () => {
      const res = await fetch(`/api/products/${id}`);
      if (!res.ok) throw new Error('Product not found');
      return res.json();
    },
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
          <p className="text-muted-foreground mb-6">Sorry, we couldn't find this product.</p>
          <Button asChild>
            <a href="/">{t('common.back')}</a>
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
