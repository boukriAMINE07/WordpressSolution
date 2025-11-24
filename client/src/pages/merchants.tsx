import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ShoppingCart, TrendingUp, Star, MapPin, Package, Bell, ChevronDown } from "lucide-react";
import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const MERCHANTS_INFO = [
  { id: 1, name: "TechCorp Electronics", location: "Silicon Valley, CA", rating: 4.8, products: 245, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop", sales: 15420, avgOrderValue: 245 },
  { id: 2, name: "FashionHub Boutique", location: "New York, NY", rating: 4.7, products: 189, image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=300&fit=crop", sales: 12340, avgOrderValue: 165 },
  { id: 3, name: "HomeGoods Store", location: "Los Angeles, CA", rating: 4.6, products: 512, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop", sales: 18920, avgOrderValue: 320 },
  { id: 4, name: "FoodMart Organic", location: "Portland, OR", rating: 4.9, products: 178, image: "https://images.unsplash.com/photo-1554224311-beee415c201f?w=400&h=300&fit=crop", sales: 9870, avgOrderValue: 85 },
  { id: 5, name: "BeautyPro Cosmetics", location: "Miami, FL", rating: 4.5, products: 341, image: "https://images.unsplash.com/photo-1596462502278-af3e5667dd70?w=400&h=300&fit=crop", sales: 21340, avgOrderValue: 190 },
  { id: 6, name: "SportGear Pro", location: "Denver, CO", rating: 4.8, products: 267, image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop", sales: 16780, avgOrderValue: 275 },
];

export default function MerchantsPage() {
  const [selectedRole, setSelectedRole] = useState('client');

  const roles = [
    { value: 'fournisseur', label: 'Supplier' },
    { value: 'commercant', label: 'Merchant' },
    { value: 'livreur', label: 'Delivery Driver' },
    { value: 'client', label: 'Customer' },
    { value: 'charge_clientele', label: 'Support Team' },
  ];

  const getRoleLabel = (role: string) => roles.find(r => r.value === role)?.label || 'Client';

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  const mockUser = {
    id: "guest",
    email: "guest@example.com",
    firstName: "Guest",
    lastName: "User",
    role: selectedRole,
    profileImageUrl: null,
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar user={mockUser} />
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Header */}
          <header className="flex items-center justify-between px-6 py-3 border-b bg-background">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2" data-testid="button-role-selector">
                    <span className="text-xs font-semibold uppercase">{getRoleLabel(selectedRole)}</span>
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuLabel className="text-xs">Select Role</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {roles.map((role) => (
                    <DropdownMenuItem
                      key={role.value}
                      onClick={() => setSelectedRole(role.value)}
                      className={selectedRole === role.value ? 'bg-primary/10' : ''}
                      data-testid={`role-option-${role.value}`}
                    >
                      <span className={selectedRole === role.value ? 'font-semibold' : ''}>{role.label}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative" data-testid="button-notifications">
                <Bell className="w-5 h-5" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                  0
                </Badge>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full" data-testid="button-user-menu">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={mockUser.profileImageUrl || undefined} />
                      <AvatarFallback>
                        {mockUser.firstName?.[0]?.toUpperCase() || 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {mockUser.firstName} {mockUser.lastName}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {mockUser.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <a href="/settings" data-testid="menu-settings">
                      Settings
                    </a>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {/* Content */}
          <main className="flex-1 overflow-y-auto bg-background">
            <div className="max-w-7xl mx-auto px-6 py-12">
              <div className="mb-8 flex items-center gap-4">
                <Button variant="ghost" size="sm" asChild className="gap-2">
                  <a href="/">
                    <ArrowLeft className="w-4 h-4" /> Back to Home
                  </a>
                </Button>
              </div>

              <div className="mb-12">
                <h2 className="text-4xl font-semibold mb-4">Trusted Sellers</h2>
                <p className="text-lg text-muted-foreground">Discover verified merchants offering quality products and excellent service</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MERCHANTS_INFO.map((merchant) => (
                  <Card key={merchant.id} className="hover-elevate transition-all overflow-hidden" data-testid={`merchant-card-${merchant.id}`}>
                    <div className="relative h-48 bg-muted overflow-hidden">
                      <img 
                        src={merchant.image}
                        alt={merchant.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <CardTitle className="text-lg">{merchant.name}</CardTitle>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground mt-2">
                            <MapPin className="w-4 h-4" />
                            {merchant.location}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded whitespace-nowrap">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold text-sm">{merchant.rating}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Products</p>
                          <p className="font-semibold flex items-center gap-1">
                            <Package className="w-4 h-4" />
                            {merchant.products}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Sales</p>
                          <p className="font-semibold flex items-center gap-1">
                            <ShoppingCart className="w-4 h-4" />
                            {merchant.sales}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Avg Order</p>
                          <p className="font-semibold flex items-center gap-1">
                            <TrendingUp className="w-4 h-4" />
                            ${merchant.avgOrderValue}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline" className="w-full justify-center">
                        Visit Shop
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
