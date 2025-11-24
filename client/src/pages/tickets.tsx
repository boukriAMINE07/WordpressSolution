import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, AlertCircle, Plus } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Tickets() {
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="heading-tickets">
            Support Tickets
          </h1>
          <p className="text-muted-foreground mt-1">
            {user.role === 'charge_clientele' ? 'Manage customer support tickets' : 'Get help with your issues'}
          </p>
        </div>
        {user.role !== 'charge_clientele' && (
          <Button data-testid="button-create-ticket">
            <Plus className="w-4 h-4 mr-2" />
            Create Ticket
          </Button>
        )}
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search tickets..."
            className="pl-10"
            data-testid="input-search-tickets"
          />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Ticket List</CardTitle>
          <CardDescription>Track and resolve support requests</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all" data-testid="tab-all-tickets">All</TabsTrigger>
              <TabsTrigger value="open" data-testid="tab-open-tickets">Open</TabsTrigger>
              <TabsTrigger value="progress" data-testid="tab-progress-tickets">In Progress</TabsTrigger>
              <TabsTrigger value="resolved" data-testid="tab-resolved-tickets">Resolved</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="pt-4">
              <div className="text-center py-12 text-muted-foreground">
                <AlertCircle className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No support tickets</p>
                <p className="text-sm">
                  {user.role === 'charge_clientele' 
                    ? 'Tickets will appear here when users need support'
                    : 'Create a ticket if you need help'}
                </p>
              </div>
            </TabsContent>
            <TabsContent value="open" className="pt-4">
              <div className="text-center py-12 text-muted-foreground">
                <p>No open tickets</p>
              </div>
            </TabsContent>
            <TabsContent value="progress" className="pt-4">
              <div className="text-center py-12 text-muted-foreground">
                <p>No tickets in progress</p>
              </div>
            </TabsContent>
            <TabsContent value="resolved" className="pt-4">
              <div className="text-center py-12 text-muted-foreground">
                <p>No resolved tickets</p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
