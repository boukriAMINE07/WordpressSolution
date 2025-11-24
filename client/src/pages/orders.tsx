import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, FileText, Eye } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const statusColors: Record<string, string> = {
  en_preparation: "bg-blue-500",
  en_cours_de_livraison: "bg-orange-500",
  livre: "bg-green-500",
  annule: "bg-red-500",
};

const statusLabels: Record<string, string> = {
  en_preparation: "In Preparation",
  en_cours_de_livraison: "In Delivery",
  livre: "Delivered",
  annule: "Cancelled",
};

export default function Orders() {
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
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!user) return null;

  const getPageTitle = () => {
    if (user.role === 'fournisseur') return "Orders from Merchants";
    if (user.role === 'commercant') return "Customer Orders";
    return "My Orders";
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold" data-testid="heading-orders">
          {getPageTitle()}
        </h1>
        <p className="text-muted-foreground mt-1">
          Track and manage all orders
        </p>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search orders..."
            className="pl-10"
            data-testid="input-search-orders"
          />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Order List</CardTitle>
          <CardDescription>View and manage order details</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
              <TabsTrigger value="preparation" data-testid="tab-preparation">In Preparation</TabsTrigger>
              <TabsTrigger value="delivery" data-testid="tab-delivery">In Delivery</TabsTrigger>
              <TabsTrigger value="delivered" data-testid="tab-delivered">Delivered</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="pt-4">
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No orders yet</p>
                <p className="text-sm">Orders will appear here once created</p>
              </div>
            </TabsContent>
            <TabsContent value="preparation" className="pt-4">
              <div className="text-center py-12 text-muted-foreground">
                <p>No orders in preparation</p>
              </div>
            </TabsContent>
            <TabsContent value="delivery" className="pt-4">
              <div className="text-center py-12 text-muted-foreground">
                <p>No orders in delivery</p>
              </div>
            </TabsContent>
            <TabsContent value="delivered" className="pt-4">
              <div className="text-center py-12 text-muted-foreground">
                <p>No delivered orders</p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
