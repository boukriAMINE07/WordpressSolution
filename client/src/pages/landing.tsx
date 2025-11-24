import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, ShoppingCart, Truck, Users, MessageSquare, Star, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Package className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-semibold">MarketHub</h1>
          </div>
          <Button asChild data-testid="button-login">
            <a href="/api/login">Sign In</a>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-transparent to-transparent rounded-3xl blur-3xl" />
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <CheckCircle2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Trusted by 1000+ businesses</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-semibold text-foreground mb-6 leading-tight">
            Your Complete<br />E-Commerce Ecosystem
          </h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Connect suppliers, merchants, delivery drivers, and customers in one seamless platform. Manage inventory, process orders, track deliveries, and grow your business with real-time insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" asChild data-testid="button-get-started" className="gap-2">
              <a href="/api/login">Get Started <ArrowRight className="w-4 h-4" /></a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#features">Learn More</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-semibold text-foreground mb-4">Built for Every Role</h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful tools designed specifically for each participant in your e-commerce ecosystem
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="hover-elevate transition-all" data-testid="card-feature-suppliers">
            <CardHeader>
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Package className="w-7 h-7 text-primary" />
              </div>
              <CardTitle className="text-xl">Suppliers</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Manage your product catalog, track inventory, and fulfill orders from multiple merchants efficiently. Monitor stock levels and optimize your operations.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate transition-all" data-testid="card-feature-merchants">
            <CardHeader>
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <ShoppingCart className="w-7 h-7 text-primary" />
              </div>
              <CardTitle className="text-xl">Merchants</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Curate products from suppliers, run your storefront, and manage customer orders with ease. Build your brand and reach more customers.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate transition-all" data-testid="card-feature-drivers">
            <CardHeader>
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Truck className="w-7 h-7 text-primary" />
              </div>
              <CardTitle className="text-xl">Delivery Drivers</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                View assigned deliveries, optimize routes, update status in real-time, and capture proof of delivery. Maximize your earnings.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate transition-all" data-testid="card-feature-customers">
            <CardHeader>
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-primary" />
              </div>
              <CardTitle className="text-xl">Customers</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Browse products, place orders, track deliveries in real-time, and rate your experience. Enjoy seamless shopping.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate transition-all" data-testid="card-feature-support">
            <CardHeader>
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <MessageSquare className="w-7 h-7 text-primary" />
              </div>
              <CardTitle className="text-xl">Support Team</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Manage tickets, resolve disputes, and provide excellent support across all user interactions. Keep everyone satisfied.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate transition-all" data-testid="card-feature-reviews">
            <CardHeader>
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Star className="w-7 h-7 text-primary" />
              </div>
              <CardTitle className="text-xl">Reviews & Ratings</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Build trust with comprehensive reviews for products, merchants, and delivery experiences. Transparent feedback system.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-card border-y py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-4xl font-semibold text-center mb-16">Why Choose MarketHub?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              {[
                { icon: CheckCircle2, title: "Real-Time Tracking", desc: "Monitor orders and deliveries from start to finish" },
                { icon: CheckCircle2, title: "Dual Order Workflows", desc: "Support both B2B and B2C order processing" },
                { icon: CheckCircle2, title: "Built-in Payments", desc: "PayPal integration for secure transactions" }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <item.icon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">{item.title}</h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-6">
              {[
                { icon: CheckCircle2, title: "Internal Messaging", desc: "Communicate seamlessly with all participants" },
                { icon: CheckCircle2, title: "Customer Support", desc: "Dedicated ticket system for issue resolution" },
                { icon: CheckCircle2, title: "Analytics & Insights", desc: "Data-driven decisions with real-time dashboards" }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <item.icon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">{item.title}</h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h3 className="text-4xl font-semibold mb-6">Ready to Transform Your Business?</h3>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
          Join thousands of suppliers, merchants, and delivery drivers already using MarketHub to streamline their operations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild data-testid="button-cta-login" className="gap-2">
            <a href="/api/login">Start Your Journey <ArrowRight className="w-4 h-4" /></a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#features">Explore Features</a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/50 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">MarketHub</h4>
              <p className="text-sm text-muted-foreground">Your complete e-commerce ecosystem</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground transition">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">About</a></li>
                <li><a href="#" className="hover:text-foreground transition">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 text-center text-sm text-muted-foreground">
            <p>© 2024 MarketHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
