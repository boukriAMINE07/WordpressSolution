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
import { Plus, Search, Package, Edit, Trash2, DollarSign, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";

export default function MyProducts() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({ name: "", price: "", stock: "", description: "" });

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['/api/products'],
    queryFn: async () => {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error('Failed to fetch products');
      return res.json();
    }
  });

  const createProductMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return apiRequest('POST', '/api/products', {
        name: data.name,
        price: parseFloat(data.price),
        stock: parseInt(data.stock),
        description: data.description || null,
      });
    },
    onSuccess: () => {
      toast({ title: t("common.success"), description: t("messages.productCreatedSuccessfully") });
      setFormData({ name: "", price: "", stock: "", description: "" });
      setIsDialogOpen(false);
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
    },
    onError: (error: any) => {
      toast({ 
        title: t("common.error"), 
        description: error?.message || t("messages.failedToCreateProduct"),
        variant: "destructive"
      });
    }
  });

  const handleCreateProduct = () => {
    if (!formData.name || !formData.price || !formData.stock) {
      toast({ title: t("common.error"), description: t("forms.fillAllFields"), variant: "destructive" });
      return;
    }
    createProductMutation.mutate(formData);
  };

  return (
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
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-product">
              <Plus className="w-4 h-4 mr-2" />
              {t("buttons.addProduct")}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{t("products.addNewProduct")}</DialogTitle>
              <DialogDescription>
                {t("products.createNewProductInStore")}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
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
                  <Label htmlFor="price">{t("forms.productPrice")} ($) *</Label>
                  <Input 
                    id="price" 
                    type="number" 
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
              <div className="space-y-2">
                <Label htmlFor="description">{t("forms.productDescription")}</Label>
                <Textarea 
                  id="description" 
                  placeholder={t("forms.enterProductDescription")} 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  data-testid="textarea-product-description" 
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={createProductMutation.isPending}>
                {t("common.cancel")}
              </Button>
              <Button 
                onClick={handleCreateProduct} 
                disabled={createProductMutation.isPending}
                data-testid="button-save-product"
              >
                {createProductMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {t("buttons.createProduct")}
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
              </CardContent>
              <CardFooter className="gap-2 flex justify-end">
                <Button variant="outline" size="sm" data-testid={`button-edit-${product.id}`}>
                  <Edit className="w-4 h-4 mr-1" />
                  {t("common.edit")}
                </Button>
                <Button variant="outline" size="sm" className="text-red-600" data-testid={`button-delete-${product.id}`}>
                  <Trash2 className="w-4 h-4 mr-1" />
                  {t("common.delete")}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
