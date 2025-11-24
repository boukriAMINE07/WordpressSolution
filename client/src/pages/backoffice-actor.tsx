import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Bell, ChevronDown } from "lucide-react";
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
import { Badge } from "@/components/ui/badge";
import FournisseurDashboard from "@/pages/fournisseur-dashboard";
import CommercantDashboard from "@/pages/commercant-dashboard";
import LivreurDashboard from "@/pages/livreur-dashboard";
import ClientDashboard from "@/pages/client-dashboard";
import SupportDashboard from "@/pages/support-dashboard";

const DASHBOARDS: Record<string, any> = {
  fournisseur: FournisseurDashboard,
  commercant: CommercantDashboard,
  livreur: LivreurDashboard,
  client: ClientDashboard,
  charge_clientele: SupportDashboard,
};

export default function BackofficeActorPage() {
  const params = useParams();
  const actorId = params.actor as string;
  const [selectedRole, setSelectedRole] = useState(actorId);

  if (!DASHBOARDS[actorId]) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-semibold">Actor Not Found</h1>
        <Link href="/backoffice">
          <Button>← Back to Backoffice</Button>
        </Link>
      </div>
    );
  }

  const roles = [
    { value: 'fournisseur', label: 'Supplier' },
    { value: 'commercant', label: 'Merchant' },
    { value: 'livreur', label: 'Delivery Driver' },
    { value: 'client', label: 'Customer' },
    { value: 'charge_clientele', label: 'Support Team' },
  ];

  const getRoleLabel = (role: string) => roles.find(r => r.value === role)?.label || 'Client';
  const DashboardComponent = DASHBOARDS[selectedRole];

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  const mockUser = {
    id: "backoffice",
    email: "backoffice@marketbub.com",
    firstName: "Backoffice",
    lastName: "Admin",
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
              <Link href="/backoffice">
                <Button variant="ghost" size="sm" className="gap-2" data-testid="button-back-backoffice">
                  <ArrowLeft className="w-4 h-4" /> Backoffice
                </Button>
              </Link>
              <div className="h-6 w-px bg-border" />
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
                      <AvatarFallback>B</AvatarFallback>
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
                    <Link href="/backoffice">← Back to Backoffice</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto bg-background">
            <DashboardComponent />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
