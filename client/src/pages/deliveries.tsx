import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Truck, MapPin, CheckCircle, Clock, Navigation } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const statusColors: Record<string, string> = {
  assigned: "bg-blue-500",
  pris_en_charge: "bg-orange-500",
  en_route: "bg-purple-500",
  livre: "bg-green-500",
};

const statusLabels: Record<string, string> = {
  assigned: "Assigned",
  pris_en_charge: "Picked Up",
  en_route: "En Route",
  livre: "Delivered",
};

export default function Deliveries() {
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
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold" data-testid="heading-deliveries">
          My Deliveries
        </h1>
        <p className="text-muted-foreground mt-1">
          Manage your assigned delivery tasks
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Map View */}
        <Card>
          <CardHeader>
            <CardTitle>Delivery Routes</CardTitle>
            <CardDescription>Optimized routes for your deliveries</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted rounded-md h-96 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <MapPin className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">Map Integration</p>
                <p className="text-sm">Route optimization and navigation will appear here</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Delivery List */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Deliveries</CardTitle>
            <CardDescription>Your assigned delivery tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12 text-muted-foreground">
              <Truck className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No deliveries assigned</p>
              <p className="text-sm">Deliveries will appear here once assigned to you</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Update delivery status and capture proof</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto py-4 flex-col gap-2" data-testid="button-pickup">
              <Clock className="w-6 h-6" />
              <span>Mark as Picked Up</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2" data-testid="button-en-route">
              <Navigation className="w-6 h-6" />
              <span>Start Route</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2" data-testid="button-delivered">
              <CheckCircle className="w-6 h-6" />
              <span>Mark as Delivered</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
