import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, ShoppingCart, Truck, Users, MessageSquare, Star } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-semibold">MarketHub</h1>
          </div>
          <Button asChild data-testid="button-login">
            <a href="/api/login">Log In</a>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-6">
            Your Complete E-Commerce Ecosystem
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Connect suppliers, merchants, delivery drivers, and customers in one seamless platform. 
            Manage inventory, process orders, track deliveries, and grow your business with real-time insights.
          </p>
          <Button size="lg" asChild data-testid="button-get-started">
            <a href="/api/login">Get Started</a>
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-semibold text-center mb-12">Built for Every Role</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card data-testid="card-feature-suppliers">
            <CardHeader>
              <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                <Package className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Suppliers</CardTitle>
              <CardDescription>
                Manage your product catalog, track inventory, and fulfill orders from multiple merchants efficiently.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card data-testid="card-feature-merchants">
            <CardHeader>
              <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                <ShoppingCart className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Merchants</CardTitle>
              <CardDescription>
                Curate products from suppliers, run your storefront, and manage customer orders with ease.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card data-testid="card-feature-drivers">
            <CardHeader>
              <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                <Truck className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Delivery Drivers</CardTitle>
              <CardDescription>
                View assigned deliveries, optimize routes, update status in real-time, and capture proof of delivery.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card data-testid="card-feature-customers">
            <CardHeader>
              <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Customers</CardTitle>
              <CardDescription>
                Browse products, place orders, track deliveries in real-time, and rate your experience.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card data-testid="card-feature-support">
            <CardHeader>
              <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Customer Support</CardTitle>
              <CardDescription>
                Manage tickets, resolve disputes, and provide excellent support across all user interactions.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card data-testid="card-feature-reviews">
            <CardHeader>
              <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Reviews & Ratings</CardTitle>
              <CardDescription>
                Build trust with comprehensive reviews for products, merchants, and delivery experiences.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-card border-y py-16 my-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-semibold mb-4">Ready to Transform Your Business?</h3>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of suppliers, merchants, and delivery drivers already using MarketHub.
          </p>
          <Button size="lg" asChild data-testid="button-cta-login">
            <a href="/api/login">Start Your Journey</a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-muted-foreground">
          <p>© 2024 MarketHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
