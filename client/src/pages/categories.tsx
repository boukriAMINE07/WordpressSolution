import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Search, Edit, Trash2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";

export default function Categories() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const { user, isLoading } = useAuth();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({ name: "", description: "" });
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; id: string | null }>({ open: false, id: null });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const { data: categories = [], isLoading: isCategoriesLoading, refetch } = useQuery({
    queryKey: ['/api/categories'],
    queryFn: async () => {
      const res = await fetch('/api/categories');
      if (!res.ok) throw new Error('Failed to fetch categories');
      return res.json();
    },
    staleTime: 0,
  });

  const createMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await apiRequest('POST', '/api/categories', data);
      return res.json();
    },
    onSuccess: () => {
      toast({ title: t("common.success"), description: "Category created successfully" });
      setFormData({ name: "", description: "" });
      setIsDialogOpen(false);
      refetch();
    },
    onError: (error: any) => {
      toast({ 
        title: t("common.error"), 
        description: error?.message || "Failed to create category",
        variant: "destructive"
      });
    }
  });

  const updateMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await apiRequest('PATCH', `/api/categories/${editingId}`, data);
      return res.json();
    },
    onSuccess: () => {
      toast({ title: t("common.success"), description: "Category updated successfully" });
      setFormData({ name: "", description: "" });
      setEditingId(null);
      setIsDialogOpen(false);
      refetch();
    },
    onError: (error: any) => {
      toast({ 
        title: t("common.error"), 
        description: error?.message || "Failed to update category",
        variant: "destructive"
      });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await apiRequest('DELETE', `/api/categories/${id}`, null);
      return res.json();
    },
    onSuccess: () => {
      toast({ title: t("common.success"), description: "Category deleted successfully" });
      refetch();
    },
    onError: (error: any) => {
      toast({ 
        title: t("common.error"), 
        description: error?.message || "Failed to delete category",
        variant: "destructive"
      });
    }
  });

  const handleCreate = () => {
    if (!formData.name.trim()) {
      toast({ title: t("common.error"), description: "Category name is required", variant: "destructive" });
      return;
    }
    createMutation.mutate(formData);
  };

  const handleUpdate = () => {
    if (!formData.name.trim()) {
      toast({ title: t("common.error"), description: "Category name is required", variant: "destructive" });
      return;
    }
    updateMutation.mutate(formData);
  };

  const handleEdit = (cat: any) => {
    setEditingId(cat.id);
    setFormData({ name: cat.name, description: cat.description || "" });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setDeleteConfirm({ open: true, id });
  };

  const filteredCategories = categories.filter((cat: any) =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const onOpenChange = (open: boolean) => {
    if (!open) {
      setEditingId(null);
      setFormData({ name: "", description: "" });
    }
    setIsDialogOpen(open);
  };

  return (
    <>
      <ConfirmDialog
        open={deleteConfirm.open}
        title="Delete Category"
        description="Are you sure you want to delete this category? This action cannot be undone."
        onConfirm={() => {
          if (deleteConfirm.id) {
            deleteMutation.mutate(deleteConfirm.id);
            setDeleteConfirm({ open: false, id: null });
          }
        }}
        onCancel={() => setDeleteConfirm({ open: false, id: null })}
        isLoading={deleteMutation.isPending}
      />
      <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="heading-categories">
            Product Categories
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage product categories for your store
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={onOpenChange}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-category" disabled={isLoading}>
              <Plus className="w-4 h-4 mr-2" />
              Add Category
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit Category" : "Add New Category"}</DialogTitle>
              <DialogDescription>
                {editingId ? "Update the category details" : "Create a new product category"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Category Name *</Label>
                <Input 
                  id="name" 
                  placeholder="e.g., Electronics, Fashion" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  data-testid="input-category-name" 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description" 
                  placeholder="Brief description of this category" 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  data-testid="input-category-description"
                  className="resize-none"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button 
                onClick={editingId ? handleUpdate : handleCreate}
                disabled={createMutation.isPending || updateMutation.isPending}
                data-testid={`button-${editingId ? 'update' : 'create'}-category`}
              >
                {(createMutation.isPending || updateMutation.isPending) && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {editingId ? "Update" : "Create"} Category
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-2">
        <Search className="w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="Search categories..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-xs"
          data-testid="input-search-categories"
        />
      </div>

      {isCategoriesLoading ? (
        <div className="flex items-center justify-center h-32">
          <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
        </div>
      ) : filteredCategories.length === 0 ? (
        <Card>
          <CardContent className="pt-6 text-center text-muted-foreground">
            No categories found. Create your first category!
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCategories.map((cat: any) => (
            <Card key={cat.id} data-testid={`card-category-${cat.id}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{cat.name}</CardTitle>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(cat)}
                      data-testid={`button-edit-category-${cat.id}`}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(cat.id)}
                      disabled={deleteMutation.isPending}
                      data-testid={`button-delete-category-${cat.id}`}
                    >
                      {deleteMutation.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4 text-destructive" />
                      )}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {cat.description || "No description"}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Created: {new Date(cat.createdAt).toLocaleDateString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      </div>
    </>
  );
}
