import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Star, ThumbsUp, Package, Truck } from "lucide-react";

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
            <h1 className="text-2xl font-semibold">Reviews & Ratings</h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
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
    </div>
  );
}
