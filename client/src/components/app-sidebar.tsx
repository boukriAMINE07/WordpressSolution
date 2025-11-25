import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  Package,
  ShoppingCart,
  Truck,
  Users,
  MessageSquare,
  LayoutDashboard,
  FileText,
  Star,
  Settings,
  LogOut,
  PackageSearch,
  ClipboardList,
  ShoppingBag,
  AlertCircle,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import type { User, UserRole } from "@shared/schema";
import { Badge } from "@/components/ui/badge";

interface AppSidebarProps {
  user: User;
}

const roleConfig: Record<UserRole, { label: string; color: string }> = {
  fournisseur: { label: "Supplier", color: "bg-blue-500" },
  commercant: { label: "Merchant", color: "bg-green-500" },
  livreur: { label: "Driver", color: "bg-orange-500" },
  client: { label: "Customer", color: "bg-purple-500" },
  charge_clientele: { label: "Support", color: "bg-pink-500" },
  admin: { label: "Admin", color: "bg-red-500" },
};

const menuItems: Record<UserRole, Array<{ title: string; url: string; icon: any }>> = {
  fournisseur: [
    { title: "Dashboard", url: "/", icon: LayoutDashboard },
    { title: "Products", url: "/products", icon: Package },
    { title: "Orders", url: "/orders", icon: FileText },
    { title: "Merchants", url: "/merchants", icon: ShoppingBag },
    { title: "Messages", url: "/messages", icon: MessageSquare },
  ],
  commercant: [
    { title: "Dashboard", url: "/", icon: LayoutDashboard },
    { title: "My Products", url: "/my-products", icon: Package },
    { title: "Categories", url: "/categories", icon: PackageSearch },
    { title: "Orders", url: "/orders", icon: FileText },
    { title: "Messages", url: "/messages", icon: MessageSquare },
  ],
  livreur: [
    { title: "Dashboard", url: "/", icon: LayoutDashboard },
    { title: "Deliveries", url: "/deliveries", icon: Truck },
    { title: "History", url: "/history", icon: ClipboardList },
    { title: "Messages", url: "/messages", icon: MessageSquare },
  ],
  client: [
    { title: "Home", url: "/", icon: LayoutDashboard },
    { title: "Shop", url: "/shop", icon: ShoppingCart },
    { title: "Orders", url: "/orders", icon: FileText },
    { title: "Messages", url: "/messages", icon: MessageSquare },
  ],
  charge_clientele: [
    { title: "Dashboard", url: "/", icon: LayoutDashboard },
    { title: "Tickets", url: "/tickets", icon: AlertCircle },
    { title: "Messages", url: "/messages", icon: MessageSquare },
    { title: "Users", url: "/users", icon: Users },
  ],
  admin: [
    { title: "Dashboard", url: "/", icon: LayoutDashboard },
    { title: "Users", url: "/users", icon: Users },
    { title: "Products", url: "/products", icon: Package },
    { title: "Orders", url: "/orders", icon: FileText },
    { title: "Support", url: "/tickets", icon: AlertCircle },
  ],
};

export function AppSidebar({ user }: AppSidebarProps) {
  const [location] = useLocation();
  const userRole = user?.role || 'client';
  const items = menuItems[userRole] || [];
  const roleInfo = roleConfig[userRole];

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <div className="px-4 py-4">
            <div className="flex items-center gap-2 mb-2">
              <Package className="w-6 h-6 text-sidebar-primary" />
              <span className="text-lg font-semibold">MarketHub</span>
            </div>
            <Badge 
              className={`${roleInfo.color} text-white text-xs`}
              data-testid="badge-user-role"
            >
              {roleInfo.label}
            </Badge>
          </div>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild
                    isActive={location === item.url}
                    data-testid={`nav-${item.title.toLowerCase().replace(' ', '-')}`}
                  >
                    <Link href={item.url}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Account</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild data-testid="nav-settings">
                  <Link href="/settings">
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild data-testid="button-logout">
              <a href="/api/logout">
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
