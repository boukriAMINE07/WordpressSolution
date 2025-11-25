import { Switch, Route } from "wouter";
import NotFound from "@/pages/not-found";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "@/components/language-switcher";
import Landing from "@/pages/landing";
import ProductDetail from "@/pages/product-detail";
import MerchantShop from "@/pages/merchant-shop";
import MerchantsPage from "@/pages/merchants";
import DriversPage from "@/pages/drivers";
import ReviewsRatingsPage from "@/pages/reviews-ratings";
import Backoffice from "@/pages/backoffice";
import BackofficeActor from "@/pages/backoffice-actor";
import FournisseurDashboard from "@/pages/fournisseur-dashboard";
import CommercantDashboard from "@/pages/commercant-dashboard";
import LivreurDashboard from "@/pages/livreur-dashboard";
import ClientDashboard from "@/pages/client-dashboard";
import SupportDashboard from "@/pages/support-dashboard";
import Products from "@/pages/products";
import MyProducts from "@/pages/my-products";
import Orders from "@/pages/orders";
import Messages from "@/pages/messages";
import Deliveries from "@/pages/deliveries";
import Shop from "@/pages/shop";
import Catalog from "@/pages/catalog";
import Tickets from "@/pages/tickets";
import Settings from "@/pages/settings";
import Categories from "@/pages/categories";
import { Bell, ChevronDown, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

function AppContent() {
  const { user, isLoading } = useAuth();
  const { t } = useTranslation();
  const [selectedRole, setSelectedRole] = useState(user?.role || 'client');
  
  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">{t('common.loading')}</div>;
  }

  // Show landing page for guests
  if (!user) {
    return (
      <Switch>
        <Route path="/" component={Landing} />
        <Route path="/product/:id" component={ProductDetail} />
        <Route path="/merchant/:id" component={MerchantShop} />
        <Route path="/merchants" component={MerchantsPage} />
        <Route path="/drivers" component={DriversPage} />
        <Route path="/reviews-ratings" component={ReviewsRatingsPage} />
        <Route path="/backoffice" component={Backoffice} />
        <Route path="/backoffice/:actor/:page" component={BackofficeActor} />
        <Route path="/backoffice/:actor" component={BackofficeActor} />
        <Route path="/categories" component={Categories} />
        <Route path="/:path*" component={NotFound} />
      </Switch>
    );
  }

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  const roles = [
    { value: 'fournisseur', label: t('buttons.supplier') },
    { value: 'commercant', label: t('buttons.merchant') },
    { value: 'livreur', label: t('buttons.deliveryDriver') },
    { value: 'client', label: t('buttons.customer') },
    { value: 'charge_clientele', label: t('buttons.supportTeam') },
  ];

  const getRoleLabel = (role: string) => roles.find(r => r.value === role)?.label || 'Client';

  const getDashboard = () => {
    switch (selectedRole) {
      case 'fournisseur':
        return FournisseurDashboard;
      case 'commercant':
        return CommercantDashboard;
      case 'livreur':
        return LivreurDashboard;
      case 'client':
        return ClientDashboard;
      case 'charge_clientele':
        return SupportDashboard;
      default:
        return ClientDashboard;
    }
  };

  const DashboardComponent = getDashboard();

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar user={user} />
        <div className="flex flex-col flex-1 overflow-hidden">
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
                  <DropdownMenuLabel className="text-xs">{t('buttons.selectRole')}</DropdownMenuLabel>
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
              <Button variant="outline" size="sm" asChild data-testid="button-backoffice-nav">
                <a href="/backoffice" className="gap-2">
                  <LayoutGrid className="w-4 h-4" />
                  <span className="text-xs font-semibold">Backoffice</span>
                </a>
              </Button>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative" data-testid="button-notifications">
                <Bell className="w-5 h-5" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                  0
                </Badge>
              </Button>
              <LanguageSwitcher />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full" data-testid="button-user-menu">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.profileImageUrl || undefined} />
                      <AvatarFallback>
                        {user.firstName?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {user.firstName} {user.lastName}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <a href="/settings" data-testid="menu-settings">
                      {t('common.settings')}
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <a href="/api/logout" data-testid="menu-logout" onClick={() => { window.location.href = "/api/logout"; }}>
                      {t('common.logout')}
                    </a>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto bg-background">
            <Switch>
              <Route path="/" component={DashboardComponent} />
              <Route path="/products" component={Products} />
              <Route path="/my-products" component={MyProducts} />
              <Route path="/categories" component={Categories} />
              <Route path="/orders" component={Orders} />
              <Route path="/messages" component={Messages} />
              <Route path="/deliveries" component={Deliveries} />
              <Route path="/shop" component={Shop} />
              <Route path="/catalog" component={Catalog} />
              <Route path="/tickets" component={Tickets} />
              <Route path="/settings" component={Settings} />
              <Route path="/product/:id" component={ProductDetail} />
              <Route path="/merchant/:id" component={MerchantShop} />
              <Route path="/merchants" component={MerchantsPage} />
              <Route path="/drivers" component={DriversPage} />
              <Route path="/reviews-ratings" component={ReviewsRatingsPage} />
              <Route component={NotFound} />
            </Switch>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default function App() {
  return <AppContent />;
}
