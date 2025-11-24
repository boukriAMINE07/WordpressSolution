import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, FileText, Eye } from "lucide-react";

const statusColors: Record<string, string> = {
  en_preparation: "bg-blue-500",
  en_cours_de_livraison: "bg-orange-500",
  livre: "bg-green-500",
  annule: "bg-red-500",
};

const getStatusLabel = (t: any, status: string): string => {
  const statusMap: Record<string, string> = {
    en_preparation: t("orders.inPreparation"),
    en_cours_de_livraison: t("orders.inDelivery"),
    livre: t("orders.delivered"),
    annule: "Cancelled",
  };
  return statusMap[status] || status;
};

export default function Orders() {
  const { t } = useTranslation();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold" data-testid="heading-orders">
          {t("orders.myOrders")}
        </h1>
        <p className="text-muted-foreground mt-1">
          {t("orders.trackAndManage")}
        </p>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder={t("orders.searchOrders")}
            className="pl-10"
            data-testid="input-search-orders"
          />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t("orders.orderList")}</CardTitle>
          <CardDescription>{t("orders.viewAndManageDetails")}</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all" data-testid="tab-all">{t("orders.all")}</TabsTrigger>
              <TabsTrigger value="preparation" data-testid="tab-preparation">{t("orders.inPreparation")}</TabsTrigger>
              <TabsTrigger value="delivery" data-testid="tab-delivery">{t("orders.inDelivery")}</TabsTrigger>
              <TabsTrigger value="delivered" data-testid="tab-delivered">{t("orders.delivered")}</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="pt-4">
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">{t("messages.noOrdersYet")}</p>
                <p className="text-sm">{t("orders.ordersWillAppear")}</p>
              </div>
            </TabsContent>
            <TabsContent value="preparation" className="pt-4">
              <div className="text-center py-12 text-muted-foreground">
                <p>{t("orders.noOrdersInPreparation")}</p>
              </div>
            </TabsContent>
            <TabsContent value="delivery" className="pt-4">
              <div className="text-center py-12 text-muted-foreground">
                <p>{t("orders.noOrdersInDelivery")}</p>
              </div>
            </TabsContent>
            <TabsContent value="delivered" className="pt-4">
              <div className="text-center py-12 text-muted-foreground">
                <p>{t("orders.noDeliveredOrders")}</p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
