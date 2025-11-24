import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { StatCard } from "@/components/stat-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, Clock, CheckCircle, XCircle, Plus } from "lucide-react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

export default function SupportDashboard() {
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
            Customer Support Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, {user.firstName || user.email}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Open Tickets"
          value="0"
          icon={AlertCircle}
          testId="stat-open-tickets"
        />
        <StatCard
          title="In Progress"
          value="0"
          icon={Clock}
          testId="stat-in-progress"
        />
        <StatCard
          title="Resolved Today"
          value="0"
          icon={CheckCircle}
          testId="stat-resolved-today"
        />
        <StatCard
          title="Avg Response Time"
          value="0h"
          icon={Clock}
          testId="stat-response-time"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Support Tickets</CardTitle>
          <CardDescription>Manage customer inquiries and issues</CardDescription>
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
              <div className="text-center py-8 text-muted-foreground">
                <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No tickets yet</p>
                <p className="text-sm">Support tickets will appear here</p>
              </div>
            </TabsContent>
            <TabsContent value="open" className="pt-4">
              <div className="text-center py-8 text-muted-foreground">
                <p>No open tickets</p>
              </div>
            </TabsContent>
            <TabsContent value="progress" className="pt-4">
              <div className="text-center py-8 text-muted-foreground">
                <p>No tickets in progress</p>
              </div>
            </TabsContent>
            <TabsContent value="resolved" className="pt-4">
              <div className="text-center py-8 text-muted-foreground">
                <p>No resolved tickets</p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Conversations</CardTitle>
            <CardDescription>Latest customer interactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <p>No recent conversations</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Performance Metrics</CardTitle>
            <CardDescription>Your support stats</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Tickets Resolved</span>
                <span className="font-medium">0</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Customer Satisfaction</span>
                <span className="font-medium">0%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">First Response Time</span>
                <span className="font-medium">0m</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
