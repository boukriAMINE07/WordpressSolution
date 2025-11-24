import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MapPin, Truck, CheckCircle, Star, Clock } from "lucide-react";

const DRIVERS_INFO = [
  { id: 1, name: "John Martinez", location: "Los Angeles, CA", rating: 4.9, deliveries: 1240, avgTime: "45 min", status: "Active", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" },
  { id: 2, name: "Sarah Chen", location: "San Francisco, CA", rating: 4.8, deliveries: 892, avgTime: "38 min", status: "Active", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" },
  { id: 3, name: "Miguel Garcia", location: "New York, NY", rating: 4.7, deliveries: 1560, avgTime: "52 min", status: "Active", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop" },
  { id: 4, name: "Emma Wilson", location: "Chicago, IL", rating: 4.9, deliveries: 1120, avgTime: "41 min", status: "Active", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" },
  { id: 5, name: "David Kim", location: "Seattle, WA", rating: 4.6, deliveries: 756, avgTime: "39 min", status: "Active", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop" },
  { id: 6, name: "Lisa Anderson", location: "Miami, FL", rating: 4.8, deliveries: 1340, avgTime: "48 min", status: "Active", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" },
];

export default function DriversPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild className="gap-2">
              <a href="/">
                <ArrowLeft className="w-4 h-4" /> Back
              </a>
            </Button>
            <h1 className="text-2xl font-semibold">Delivery Drivers</h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h2 className="text-4xl font-semibold mb-4">Professional Drivers Network</h2>
          <p className="text-lg text-muted-foreground">Fast, reliable, and professional delivery service across all regions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DRIVERS_INFO.map((driver) => (
            <Card key={driver.id} className="hover-elevate transition-all" data-testid={`driver-card-${driver.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 flex-1">
                    <img 
                      src={driver.image}
                      alt={driver.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <CardTitle className="text-lg">{driver.name}</CardTitle>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        {driver.location}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-sm">{driver.rating}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Deliveries</p>
                    <p className="font-semibold flex items-center gap-1">
                      <Truck className="w-4 h-4 text-primary" />
                      {driver.deliveries}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Avg Time</p>
                    <p className="font-semibold flex items-center gap-1">
                      <Clock className="w-4 h-4 text-primary" />
                      {driver.avgTime}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <Badge variant="outline" className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                    {driver.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
