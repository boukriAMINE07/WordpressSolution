import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, Building2, Truck, ShoppingCart, Headphones } from "lucide-react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";

const ACTORS = [
  {
    id: 'fournisseur',
    title: 'Suppliers',
    description: 'Manage product suppliers and their inventory',
    icon: Building2,
    color: 'bg-blue-500',
  },
  {
    id: 'commercant',
    title: 'Merchants',
    description: 'Manage merchant stores and orders',
    icon: ShoppingCart,
    color: 'bg-green-500',
  },
  {
    id: 'livreur',
    title: 'Delivery Drivers',
    description: 'Manage delivery fleet and tracking',
    icon: Truck,
    color: 'bg-orange-500',
  },
  {
    id: 'client',
    title: 'Customers',
    description: 'Manage customer accounts and orders',
    icon: ShoppingCart,
    color: 'bg-purple-500',
  },
  {
    id: 'charge_clientele',
    title: 'Support Team',
    description: 'Manage customer support tickets and issues',
    icon: Headphones,
    color: 'bg-pink-500',
  },
];

export default function Backoffice() {
  const { data: users = [], isLoading } = useQuery({
    queryKey: ['/api/users'],
    queryFn: async () => {
      const res = await fetch('/api/users');
      if (!res.ok) return [];
      return res.json();
    }
  });

  const getCounts = (role: string) => {
    return users.filter((u: any) => u.role === role).length;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold">MarketHub Backoffice</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Manage all actors and dashboards in the platform
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <>
              {[...Array(5)].map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <Skeleton className="h-12 w-12 rounded-lg" />
                      <Skeleton className="h-6 w-10 rounded" />
                    </div>
                    <Skeleton className="h-6 w-40 mb-2" />
                    <Skeleton className="h-4 w-full" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-10 w-full" />
                  </CardContent>
                </Card>
              ))}
            </>
          ) : (
            ACTORS.map((actor) => {
              const Icon = actor.icon;
              const count = getCounts(actor.id);
              return (
                <Link key={actor.id} href={`/backoffice/${actor.id}`}>
                  <Card className="hover-elevate transition-all cursor-pointer h-full" data-testid={`actor-card-${actor.id}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between mb-4">
                        <div className={`${actor.color} rounded-lg p-3`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <Badge variant="outline">{count}</Badge>
                      </div>
                      <CardTitle className="text-xl">{actor.title}</CardTitle>
                      <CardDescription>{actor.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full" variant="outline">
                        Access Dashboard
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
