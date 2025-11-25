import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { StatCard } from "@/components/stat-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShoppingCart, DollarSign, Truck, Star, Plus, Folder, Package, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";

export default function CommercantDashboard() {
  const { t } = useTranslation();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();

  const { data: categories = [] } = useQuery({
    queryKey: ['/api/categories'],
    queryFn: async () => {
      const res = await fetch('/api/categories');
      if (!res.ok) throw new Error('Failed to fetch categories');
      return res.json();
    }
  });

  const { data: products = [] } = useQuery({
    queryKey: ['/api/products'],
    queryFn: async () => {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error('Failed to fetch products');
      return res.json();
    }
  });

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: t("common.unauthorized"),
        description: t("common.loggedOut"),
        variant: "destructive",
      });
      setTimeout(() => {
        // No login required;
      }, 500);
    }
  }, [isAuthenticated, authLoading, toast, t]);

  if (authLoading) {
    return (
      <div className="p-6 space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="heading-dashboard">
            {t("dashboard.merchantDashboard")}
          </h1>
          <p className="text-muted-foreground mt-1">
            {t("common.home")}, {user.businessName || user.firstName || user.email}
          </p>
        </div>
        <Button asChild data-testid="button-browse-catalog">
          <Link href="/catalog">
            <Plus className="w-4 h-4 mr-2" />
            {t("buttons.browseCatalog")}
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title={t("dashboard.totalSales")}
          value="$0.00"
          icon={DollarSign}
          testId="stat-total-sales"
        />
        <StatCard
          title={t("dashboard.activeOrders")}
          value="0"
          icon={ShoppingCart}
          testId="stat-active-orders"
        />
        <StatCard
          title={t("dashboard.deliveryPerformance")}
          value="0%"
          icon={Truck}
          testId="stat-delivery-performance"
        />
        <StatCard
          title={t("dashboard.customerRating")}
          value="0.0"
          icon={Star}
          testId="stat-customer-rating"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t("orders.myOrders")}</CardTitle>
          <CardDescription>{t("messages.noOrdersYet")}</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all" data-testid="tab-all-orders">{t("orders.all")}</TabsTrigger>
              <TabsTrigger value="pending" data-testid="tab-pending-orders">{t("common.pending")}</TabsTrigger>
              <TabsTrigger value="progress" data-testid="tab-in-progress-orders">{t("orders.inPreparation")}</TabsTrigger>
              <TabsTrigger value="delivered" data-testid="tab-delivered-orders">{t("orders.delivered")}</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="pt-4">
              <div className="text-center py-8 text-muted-foreground">
                <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>{t("messages.noOrdersYet")}</p>
                <p className="text-sm">{t("orders.ordersWillAppear")}</p>
              </div>
            </TabsContent>
            <TabsContent value="pending" className="pt-4">
              <div className="text-center py-8 text-muted-foreground">
                <p>{t("orders.noOrdersInPreparation")}</p>
              </div>
            </TabsContent>
            <TabsContent value="progress" className="pt-4">
              <div className="text-center py-8 text-muted-foreground">
                <p>{t("orders.noOrdersInPreparation")}</p>
              </div>
            </TabsContent>
            <TabsContent value="delivered" className="pt-4">
              <div className="text-center py-8 text-muted-foreground">
                <p>{t("orders.noDeliveredOrders")}</p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Folder className="w-5 h-5 text-primary" />
              Product Categories
            </CardTitle>
            <CardDescription>Manage your product categories</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <p className="font-semibold text-lg">{categories.length}</p>
                <p className="text-sm text-muted-foreground">Categories created</p>
              </div>
              <Folder className="w-8 h-8 text-muted-foreground opacity-50" />
            </div>
            <Button asChild className="w-full" data-testid="button-manage-categories">
              <Link href="/categories">
                Manage Categories
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5 text-primary" />
              My Products
            </CardTitle>
            <CardDescription>Organize your inventory</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <p className="font-semibold text-lg">{products.length}</p>
                <p className="text-sm text-muted-foreground">Products uploaded</p>
              </div>
              <Package className="w-8 h-8 text-muted-foreground opacity-50" />
            </div>
            <Button asChild className="w-full" data-testid="button-manage-products">
              <Link href="/my-products">
                Manage Products
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Top Selling Products</CardTitle>
            <CardDescription>Your best performing items</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <Star className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No sales data yet</p>
              <p className="text-sm">Top products will appear here</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates and notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <p>No recent activity</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
