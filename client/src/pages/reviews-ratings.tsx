import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Star, ThumbsUp, Package, Truck, Bell, ChevronDown } from "lucide-react";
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

const REVIEWS_INFO = [
  { id: 1, type: "product", title: "Wireless Headphones", reviewer: "Alex Johnson", rating: 5, text: "Excellent sound quality and very comfortable. Battery lasts for days!", date: "2 days ago", verified: true },
  { id: 2, type: "merchant", title: "TechCorp Electronics", reviewer: "Maria Garcia", rating: 5, text: "Amazing selection and fast shipping. Highly recommended!", date: "5 days ago", verified: true },
  { id: 3, type: "delivery", title: "Fast Delivery Service", reviewer: "James Wilson", rating: 4, text: "Driver was professional and delivery was on time.", date: "1 week ago", verified: true },
  { id: 4, type: "product", title: "Premium Denim Jacket", reviewer: "Lisa Chen", rating: 4, text: "Good quality fabric. Fits perfectly as described.", date: "1 week ago", verified: true },
  { id: 5, type: "merchant", title: "FashionHub Boutique", reviewer: "David Brown", rating: 5, text: "Love the collection here. Customer service is amazing too!", date: "2 weeks ago", verified: true },
  { id: 6, type: "delivery", title: "Reliable Delivery Driver", reviewer: "Sarah Martinez", rating: 5, text: "Professional, courteous, and always on time!", date: "2 weeks ago", verified: true },
  { id: 7, type: "product", title: "Organic Coffee Beans", reviewer: "Michael Anderson", rating: 4, text: "Fresh and delicious. Great value for the price.", date: "3 weeks ago", verified: true },
  { id: 8, type: "merchant", title: "HomeGoods Store", reviewer: "Emma Wilson", rating: 5, text: "Wide variety of products at competitive prices.", date: "3 weeks ago", verified: true },
];

export default function ReviewsRatingsPage() {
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
                <h2 className="text-4xl font-semibold mb-4">Community Reviews</h2>
                <p className="text-lg text-muted-foreground">Trusted feedback from verified buyers and users</p>
              </div>

              <div className="space-y-4">
                {REVIEWS_INFO.map((review) => (
                  <Card key={review.id} className="hover-elevate transition-all" data-testid={`review-card-${review.id}`}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-lg">{review.title}</h3>
                            {review.type === "product" && <Badge variant="secondary" className="gap-1"><Package className="w-3 h-3" /> Product</Badge>}
                            {review.type === "merchant" && <Badge variant="secondary" className="gap-1"><Star className="w-3 h-3" /> Merchant</Badge>}
                            {review.type === "delivery" && <Badge variant="secondary" className="gap-1"><Truck className="w-3 h-3" /> Delivery</Badge>}
                            {review.verified && <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100 gap-1"><ThumbsUp className="w-3 h-3" /> Verified</Badge>}
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">{review.text}</p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{review.reviewer}</span>
                            <span>•</span>
                            <span>{review.date}</span>
                          </div>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-5 h-5 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`}
                              />
                            ))}
                          </div>
                          <span className="font-semibold text-lg">{review.rating}.0</span>
                        </div>
                      </div>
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
