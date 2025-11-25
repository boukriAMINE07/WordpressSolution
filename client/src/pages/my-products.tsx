import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Search, Package, Edit, Trash2, DollarSign, Loader2, Image, X } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { ConfirmDialog } from "@/components/confirm-dialog";

export default function MyProducts() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; id: string | null }>({ open: false, id: null });
  const [formData, setFormData] = useState({ 
    name: "", 
    price: "", 
    stock: "", 
    description: "",
    brand: "",
    sku: "",
    categoryId: "",
    specifications: "",
    weight: "",
    dimensions: "",
    warranty: "",
    imageUrl: "",
    images: [] as string[]
  });
  const [imageInput, setImageInput] = useState("");

  const { data: categories = [] } = useQuery({
    queryKey: ['/api/categories'],
    queryFn: async () => {
      const res = await fetch('/api/categories');
      if (!res.ok) throw new Error('Failed to fetch categories');
      return res.json();
    }
  });

  const { data: products = [], isLoading, refetch } = useQuery({
    queryKey: ['/api/products'],
    queryFn: async () => {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error('Failed to fetch products');
      return res.json();
    },
    staleTime: 0,
  });

  const createProductMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return apiRequest('POST', '/api/products', {
        name: data.name,
        brand: data.brand || null,
        sku: data.sku || null,
        categoryId: data.categoryId || null,
        price: parseFloat(data.price),
        stock: parseInt(data.stock),
        description: data.description || null,
        specifications: data.specifications || null,
        weight: data.weight || null,
        dimensions: data.dimensions || null,
        warranty: data.warranty || null,
        imageUrl: data.imageUrl || null,
        images: data.images.length > 0 ? data.images : null,
      });
    },
    onSuccess: () => {
      toast({ title: t("common.success"), description: t("messages.productCreatedSuccessfully") });
      resetForm();
      refetch();
    },
    onError: (error: any) => {
      toast({ 
        title: t("common.error"), 
        description: error?.message || t("messages.failedToCreateProduct"),
        variant: "destructive"
      });
    }
  });

  const updateProductMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return apiRequest('PATCH', `/api/products/${editingProductId}`, {
        name: data.name,
        brand: data.brand || null,
        sku: data.sku || null,
        categoryId: data.categoryId || null,
        price: parseFloat(data.price),
        stock: parseInt(data.stock),
        description: data.description || null,
        specifications: data.specifications || null,
        weight: data.weight || null,
        dimensions: data.dimensions || null,
        warranty: data.warranty || null,
        imageUrl: data.imageUrl || null,
        images: data.images.length > 0 ? data.images : null,
      });
    },
    onSuccess: () => {
      toast({ title: t("common.success"), description: "Product updated successfully" });
      resetForm();
      refetch();
    },
    onError: (error: any) => {
      toast({ 
        title: t("common.error"), 
        description: error?.message || "Failed to update product",
        variant: "destructive"
      });
    }
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (productId: string) => {
      return apiRequest('DELETE', `/api/products/${productId}`, null);
    },
    onSuccess: () => {
      toast({ title: t("common.success"), description: "Product deleted successfully" });
      refetch();
    },
    onError: (error: any) => {
      toast({ 
        title: t("common.error"), 
        description: error?.message || "Failed to delete product",
        variant: "destructive"
      });
    }
  });

  const resetForm = () => {
    setFormData({ 
      name: "", price: "", stock: "", description: "", brand: "", sku: "", categoryId: "",
      specifications: "", weight: "", dimensions: "", warranty: "", imageUrl: "", images: [] 
    });
    setImageInput("");
    setEditingProductId(null);
    setIsDialogOpen(false);
  };

  const handleCreateProduct = () => {
    if (!formData.name || !formData.price || !formData.stock) {
      toast({ title: t("common.error"), description: t("forms.fillAllFields"), variant: "destructive" });
      return;
    }
    createProductMutation.mutate(formData);
  };

  const handleEditProduct = (product: any) => {
    setEditingProductId(product.id);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      stock: product.stock.toString(),
      description: product.description || "",
      brand: product.brand || "",
      sku: product.sku || "",
      categoryId: product.categoryId || "",
      specifications: product.specifications || "",
      weight: product.weight || "",
      dimensions: product.dimensions || "",
      warranty: product.warranty || "",
      imageUrl: product.imageUrl || "",
      images: product.images || [],
    });
    setIsDialogOpen(true);
  };

  const handleUpdateProduct = () => {
    if (!formData.name || !formData.price || !formData.stock) {
      toast({ title: t("common.error"), description: t("forms.fillAllFields"), variant: "destructive" });
      return;
    }
    updateProductMutation.mutate(formData);
  };

  const handleDeleteProduct = (productId: string) => {
    setDeleteConfirm({ open: true, id: productId });
  };

  const handleAddImage = () => {
    if (imageInput.trim()) {
      setFormData({...formData, images: [...formData.images, imageInput]});
      setImageInput("");
    }
  };

  const handleRemoveImage = (index: number) => {
    setFormData({...formData, images: formData.images.filter((_, i) => i !== index)});
  };

  return (
    <>
      <ConfirmDialog
        open={deleteConfirm.open}
        title="Delete Product"
        description="Are you sure you want to delete this product? This action cannot be undone."
        onConfirm={() => {
          if (deleteConfirm.id) {
            deleteProductMutation.mutate(deleteConfirm.id);
            setDeleteConfirm({ open: false, id: null });
          }
        }}
        onCancel={() => setDeleteConfirm({ open: false, id: null })}
        isLoading={deleteProductMutation.isPending}
      />
      <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="heading-my-products">
            {t("pages.myProducts")}
          </h1>
          <p className="text-muted-foreground mt-1">
            {t("messages.manageProductInventory")}
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          if (!open) resetForm();
          setIsDialogOpen(open);
        }}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-product" onClick={() => {
              setEditingProductId(null);
              setFormData({ 
                name: "", price: "", stock: "", description: "", brand: "", sku: "", categoryId: "",
                specifications: "", weight: "", dimensions: "", warranty: "", imageUrl: "", images: [] 
              });
              setImageInput("");
            }}>
              <Plus className="w-4 h-4 mr-2" />
              {t("buttons.addProduct")}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingProductId ? "Edit Product" : t("products.addNewProduct")}</DialogTitle>
              <DialogDescription>
                {editingProductId ? "Update product details" : t("products.createNewProductInStore")}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto">
              {/* Basic Info */}
              <div className="space-y-2">
                <Label htmlFor="name">{t("forms.productName")} *</Label>
                <Input 
                  id="name" 
                  placeholder={t("forms.enterProductName")} 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  data-testid="input-product-name" 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="brand">Brand</Label>
                  <Input 
                    id="brand" 
                    placeholder="e.g., Apple, Samsung" 
                    value={formData.brand}
                    onChange={(e) => setFormData({...formData, brand: e.target.value})}
                    data-testid="input-product-brand" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sku">SKU/Product Code</Label>
                  <Input 
                    id="sku" 
                    placeholder="e.g., PROD-001" 
                    value={formData.sku}
                    onChange={(e) => setFormData({...formData, sku: e.target.value})}
                    data-testid="input-product-sku" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={formData.categoryId} onValueChange={(value) => setFormData({...formData, categoryId: value})}>
                  <SelectTrigger data-testid="select-product-category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat: any) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Pricing & Stock */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">{t("forms.productPrice")} ($) *</Label>
                  <Input 
                    id="price" 
                    type="number" 
                    step="0.01"
                    placeholder={t("forms.enterProductPrice")} 
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    data-testid="input-product-price" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stock">{t("forms.productStock")} *</Label>
                  <Input 
                    id="stock" 
                    type="number" 
                    placeholder={t("forms.enterProductStock")} 
                    value={formData.stock}
                    onChange={(e) => setFormData({...formData, stock: e.target.value})}
                    data-testid="input-product-stock" 
                  />
                </div>
              </div>

              {/* Description & Specifications */}
              <div className="space-y-2">
                <Label htmlFor="description">{t("forms.productDescription")}</Label>
                <Textarea 
                  id="description" 
                  placeholder="Describe your product..." 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  data-testid="textarea-product-description" 
                  className="min-h-20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="specifications">Specifications/Features</Label>
                <Textarea 
                  id="specifications" 
                  placeholder="List features, specs, materials, etc." 
                  value={formData.specifications}
                  onChange={(e) => setFormData({...formData, specifications: e.target.value})}
                  data-testid="textarea-product-specs"
                  className="min-h-16"
                />
              </div>

              {/* Physical Attributes */}
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight</Label>
                  <Input 
                    id="weight" 
                    placeholder="e.g., 1.5 kg" 
                    value={formData.weight}
                    onChange={(e) => setFormData({...formData, weight: e.target.value})}
                    data-testid="input-product-weight" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dimensions">Dimensions</Label>
                  <Input 
                    id="dimensions" 
                    placeholder="e.g., 10x20x30 cm" 
                    value={formData.dimensions}
                    onChange={(e) => setFormData({...formData, dimensions: e.target.value})}
                    data-testid="input-product-dimensions" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="warranty">Warranty</Label>
                  <Input 
                    id="warranty" 
                    placeholder="e.g., 2 years" 
                    value={formData.warranty}
                    onChange={(e) => setFormData({...formData, warranty: e.target.value})}
                    data-testid="input-product-warranty" 
                  />
                </div>
              </div>

              {/* Images */}
              <div className="space-y-2">
                <Label htmlFor="imageUrl">Main Image URL</Label>
                <Input 
                  id="imageUrl" 
                  placeholder="https://example.com/image.jpg" 
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                  data-testid="input-product-image-url" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="images">Additional Images</Label>
                <div className="flex gap-2">
                  <Input 
                    id="images" 
                    placeholder="Paste image URL and click Add" 
                    value={imageInput}
                    onChange={(e) => setImageInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddImage()}
                    data-testid="input-product-images" 
                  />
                  <Button 
                    type="button" 
                    size="sm" 
                    variant="outline"
                    onClick={handleAddImage}
                    data-testid="button-add-image"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                {formData.images.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.images.map((img, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-muted p-2 rounded-md text-sm">
                        <Image className="w-4 h-4" />
                        <span className="truncate max-w-[150px]">{img.substring(0, 20)}...</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="text-red-600 hover:text-red-700"
                          data-testid={`button-remove-image-${idx}`}
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => resetForm()} disabled={createProductMutation.isPending || updateProductMutation.isPending}>
                {t("common.cancel")}
              </Button>
              <Button 
                onClick={editingProductId ? handleUpdateProduct : handleCreateProduct} 
                disabled={createProductMutation.isPending || updateProductMutation.isPending}
                data-testid="button-save-product"
              >
                {(createProductMutation.isPending || updateProductMutation.isPending) && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {editingProductId ? "Update Product" : t("buttons.createProduct")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-2">
        <Search className="w-4 h-4 text-muted-foreground" />
        <Input
          placeholder={t("buttons.browseProducts")}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
          data-testid="input-search-products"
        />
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-12">
          <Package className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-lg text-muted-foreground">{t("products.noProducts")}</p>
          <p className="text-sm text-muted-foreground">{t("messages.createFirstProduct")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product: any) => (
            <Card key={product.id} className="hover-elevate transition-all" data-testid={`product-card-${product.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                    <CardDescription>{product.description || "No description"}</CardDescription>
                  </div>
                  <Badge variant={product.isActive ? "default" : "secondary"}>
                    {product.isActive ? t("common.active") : t("common.inactive")}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {product.brand && (
                  <p className="text-sm text-muted-foreground"><strong>Brand:</strong> {product.brand}</p>
                )}
                {product.sku && (
                  <p className="text-sm text-muted-foreground"><strong>SKU:</strong> {product.sku}</p>
                )}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-green-600" />
                    <span className="font-semibold">${product.price}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-blue-600" />
                    <span className="font-semibold">{product.stock} {t("common.stock")}</span>
                  </div>
                </div>
                {product.weight && (
                  <p className="text-xs text-muted-foreground">⚖️ {product.weight}</p>
                )}
                {product.warranty && (
                  <p className="text-xs text-muted-foreground">🛡️ {product.warranty}</p>
                )}
              </CardContent>
              <CardFooter className="gap-2 flex justify-end">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleEditProduct(product)}
                  data-testid={`button-edit-${product.id}`}
                >
                  <Edit className="w-4 h-4 mr-1" />
                  {t("common.edit")}
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-red-600" 
                  onClick={() => handleDeleteProduct(product.id)}
                  disabled={deleteProductMutation.isPending}
                  data-testid={`button-delete-${product.id}`}
                >
                  {deleteProductMutation.isPending ? <Loader2 className="w-4 h-4 mr-1 animate-spin" /> : <Trash2 className="w-4 h-4 mr-1" />}
                  {t("common.delete")}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
      </div>
    </>
  );
}
