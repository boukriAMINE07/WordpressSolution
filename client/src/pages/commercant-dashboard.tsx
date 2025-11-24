import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { StatCard } from "@/components/stat-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShoppingCart, DollarSign, Truck, Star, Plus } from "lucide-react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

export default function CommercantDashboard() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, authLoading, toast]);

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
            Merchant Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, {user.businessName || user.firstName || user.email}
          </p>
        </div>
        <Button asChild data-testid="button-browse-catalog">
          <Link href="/catalog">
            <Plus className="w-4 h-4 mr-2" />
            Browse Catalog
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Sales"
          value="$0.00"
          icon={DollarSign}
          testId="stat-total-sales"
        />
        <StatCard
          title="Active Orders"
          value="0"
          icon={ShoppingCart}
          testId="stat-active-orders"
        />
        <StatCard
          title="Delivery Performance"
          value="0%"
          icon={Truck}
          testId="stat-delivery-performance"
        />
        <StatCard
          title="Customer Rating"
          value="0.0"
          icon={Star}
          testId="stat-customer-rating"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Orders</CardTitle>
          <CardDescription>Manage customer orders</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all" data-testid="tab-all-orders">All</TabsTrigger>
              <TabsTrigger value="pending" data-testid="tab-pending-orders">Pending</TabsTrigger>
              <TabsTrigger value="progress" data-testid="tab-in-progress-orders">In Progress</TabsTrigger>
              <TabsTrigger value="delivered" data-testid="tab-delivered-orders">Delivered</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="pt-4">
              <div className="text-center py-8 text-muted-foreground">
                <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No orders yet</p>
                <p className="text-sm">Customer orders will appear here</p>
              </div>
            </TabsContent>
            <TabsContent value="pending" className="pt-4">
              <div className="text-center py-8 text-muted-foreground">
                <p>No pending orders</p>
              </div>
            </TabsContent>
            <TabsContent value="progress" className="pt-4">
              <div className="text-center py-8 text-muted-foreground">
                <p>No orders in progress</p>
              </div>
            </TabsContent>
            <TabsContent value="delivered" className="pt-4">
              <div className="text-center py-8 text-muted-foreground">
                <p>No delivered orders</p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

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
