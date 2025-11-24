import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { StatCard } from "@/components/stat-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Package, Users, DollarSign, AlertCircle, Plus } from "lucide-react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

export default function FournisseurDashboard() {
  const { t } = useTranslation();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();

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
            {t("dashboard.supplierDashboard")}
          </h1>
          <p className="text-muted-foreground mt-1">
            {t("common.home")}, {user.firstName || user.email}
          </p>
        </div>
        <Button asChild data-testid="button-add-product">
          <Link href="/products/new">
            <Plus className="w-4 h-4 mr-2" />
            {t("buttons.addProduct")}
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title={t("dashboard.totalProducts")}
          value="0"
          icon={Package}
          testId="stat-total-products"
        />
        <StatCard
          title={t("dashboard.activeMerchants")}
          value="0"
          icon={Users}
          testId="stat-active-merchants"
        />
        <StatCard
          title={t("dashboard.totalRevenue")}
          value="$0.00"
          icon={DollarSign}
          testId="stat-total-revenue"
        />
        <StatCard
          title={t("dashboard.pendingOrders")}
          value="0"
          icon={AlertCircle}
          testId="stat-pending-orders"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>{t("dashboard.recentOrders")}</CardTitle>
            <CardDescription>{t("dashboard.latestOrdersFromMerchants")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>{t("dashboard.noOrdersYet")}</p>
              <p className="text-sm">{t("dashboard.ordersFromMerchants")}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Low Stock Alerts</CardTitle>
            <CardDescription>Products running low on inventory</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>All products are well stocked</p>
              <p className="text-sm">Low stock alerts will appear here</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
