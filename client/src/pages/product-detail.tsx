import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowLeft, ShoppingCart, Package, Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useState } from "react";

export default function ProductDetail() {
  const { id } = useParams();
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

  const displayImage = product.images && product.images.length > 0 
    ? product.images[selectedImageIdx] 
    : product.imageUrl || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop";

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Button variant="ghost" size="sm" asChild className="gap-2">
            <a href="/" data-testid="button-back"><ArrowLeft className="w-4 h-4" /> Back</a>
          </Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Images */}
          <div className="space-y-4">
            <div className="overflow-hidden rounded-lg bg-muted h-96">
              <img 
                src={displayImage}
                alt={product.name}
                onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop"; }}
                className="w-full h-full object-cover"
                data-testid={`product-image-${product.id}`}
              />
            </div>
            
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`overflow-hidden rounded-lg bg-muted h-20 border-2 transition-all ${
                      selectedImageIdx === idx ? 'border-primary' : 'border-transparent hover:border-border'
                    }`}
                    data-testid={`thumbnail-${idx}`}
                  >
                    <img 
                      src={img}
                      alt={`Product ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
              {product.brand && <p className="text-lg text-muted-foreground">Brand: {product.brand}</p>}
            </div>

            <div className="flex items-center gap-4">
              <span className="text-4xl font-bold text-primary">${product.price}</span>
              {product.rating && (
                <div className="flex items-center gap-2 bg-yellow-50 dark:bg-yellow-900/20 px-4 py-2 rounded">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{product.rating}</span>
                  <span className="text-sm text-muted-foreground">({product.reviewCount || 0} reviews)</span>
                </div>
              )}
            </div>

            <div className="space-y-2 pb-6 border-b">
              {product.sku && <p className="text-sm"><strong>SKU:</strong> {product.sku}</p>}
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4" />
                <p className="text-sm">
                  <strong>Stock:</strong> {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                </p>
              </div>
            </div>

            {product.description && (
              <div>
                <p className="font-semibold text-lg mb-2">Description</p>
                <p className="text-muted-foreground">{product.description}</p>
              </div>
            )}

            {product.specifications && (
              <div>
                <p className="font-semibold text-lg mb-2">Specifications</p>
                <p className="text-muted-foreground whitespace-pre-wrap text-sm">{product.specifications}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 pb-6 border-b">
              {product.weight && (
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Weight</p>
                  <p className="font-semibold">{product.weight}</p>
                </div>
              )}
              {product.dimensions && (
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Dimensions</p>
                  <p className="font-semibold">{product.dimensions}</p>
                </div>
              )}
              {product.warranty && (
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Warranty</p>
                  <p className="font-semibold">{product.warranty}</p>
                </div>
              )}
            </div>

            <Button size="lg" className="w-full" disabled={product.stock === 0} asChild data-testid={`button-add-to-cart-${product.id}`}>
              <a href="/">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
