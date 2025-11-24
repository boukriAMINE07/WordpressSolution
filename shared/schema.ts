import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  decimal,
  boolean,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// ============================================
// SESSION & AUTH TABLES (Required for Replit Auth)
// ============================================

export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// ============================================
// USER ROLES & MANAGEMENT
// ============================================

export type UserRole = 'fournisseur' | 'commercant' | 'livreur' | 'client' | 'charge_clientele' | 'admin';

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: varchar("role", { length: 50 }).notNull().$type<UserRole>(),
  phone: varchar("phone", { length: 20 }),
  address: text("address"),
  businessName: varchar("business_name", { length: 255 }), // For suppliers and merchants
  isActive: boolean("is_active").default(true).notNull(),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0"),
  totalReviews: integer("total_reviews").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const upsertUserSchema = createInsertSchema(users, {
  email: z.string().email().optional(),
  role: z.enum(['fournisseur', 'commercant', 'livreur', 'client', 'charge_clientele', 'admin']),
  phone: z.string().optional(),
});

export type UpsertUser = z.infer<typeof upsertUserSchema>;
export type User = typeof users.$inferSelect;

// ============================================
// PRODUCT CATALOG
// ============================================

export const productCategories = pgTable("product_categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  supplierId: varchar("supplier_id").notNull().references(() => users.id),
  categoryId: varchar("category_id").references(() => productCategories.id),
  sku: varchar("sku", { length: 100 }),
  name: varchar("name", { length: 255 }).notNull(),
  brand: varchar("brand", { length: 255 }),
  description: text("description"),
  specifications: text("specifications"), // Detailed specs/features
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  stock: integer("stock").default(0).notNull(),
  imageUrl: text("image_url"), // Use text instead of varchar for longer URLs
  images: text("images").array(), // Additional product images (JSON array of URLs)
  weight: varchar("weight", { length: 50 }), // e.g., "1.5 kg"
  dimensions: varchar("dimensions", { length: 100 }), // e.g., "10x20x30 cm"
  warranty: varchar("warranty", { length: 100 }),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0"),
  reviewCount: integer("review_count").default(0).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertProductSchema = createInsertSchema(products, {
  sku: z.string().max(100).nullable().optional(),
  name: z.string().min(1).max(255),
  brand: z.string().max(255).nullable().optional(),
  description: z.string().nullable().optional(),
  specifications: z.string().nullable().optional(),
  price: z.union([z.string().regex(/^\d+(\.\d{1,2})?$/), z.number()]).transform(val => typeof val === 'string' ? val : val.toString()),
  stock: z.union([z.number().int().min(0), z.string().transform(v => parseInt(v))]).transform(val => typeof val === 'string' ? parseInt(val) : val),
  imageUrl: z.string().url().nullable().optional(),
  images: z.string().array().nullable().optional(),
  weight: z.string().max(50).nullable().optional(),
  dimensions: z.string().max(100).nullable().optional(),
  warranty: z.string().max(100).nullable().optional(),
}).omit({ id: true, rating: true, reviewCount: true, createdAt: true, updatedAt: true });

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;
export type ProductCategory = typeof productCategories.$inferSelect;

// ============================================
// MERCHANT PRODUCTS (Multi-vendor support)
// ============================================

export const merchantProducts = pgTable("merchant_products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  merchantId: varchar("merchant_id").notNull().references(() => users.id),
  productId: varchar("product_id").notNull().references(() => products.id),
  customPrice: decimal("custom_price", { precision: 10, scale: 2 }), // Merchant can set their own price
  isPublished: boolean("is_published").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertMerchantProductSchema = createInsertSchema(merchantProducts, {
  customPrice: z.string().regex(/^\d+(\.\d{1,2})?$/).optional(),
}).omit({ id: true, createdAt: true, updatedAt: true });

export type InsertMerchantProduct = z.infer<typeof insertMerchantProductSchema>;
export type MerchantProduct = typeof merchantProducts.$inferSelect;

// ============================================
// ORDERS
// ============================================

export type OrderStatus = 'en_preparation' | 'en_cours_de_livraison' | 'livre' | 'annule';
export type OrderType = 'commercial' | 'ecommerce'; // commercial: Merchant->Supplier, ecommerce: Client->Merchant

export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderNumber: varchar("order_number", { length: 50 }).notNull().unique(),
  type: varchar("type", { length: 20 }).notNull().$type<OrderType>(),
  buyerId: varchar("buyer_id").notNull().references(() => users.id), // Merchant or Client
  sellerId: varchar("seller_id").notNull().references(() => users.id), // Supplier or Merchant
  status: varchar("status", { length: 50 }).notNull().$type<OrderStatus>().default('en_preparation'),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  shippingAddress: text("shipping_address"),
  notes: text("notes"),
  canModify: boolean("can_modify").default(true).notNull(), // Can modify before shipment
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const orderItems = pgTable("order_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").notNull().references(() => orders.id, { onDelete: 'cascade' }),
  productId: varchar("product_id").notNull().references(() => products.id),
  quantity: integer("quantity").notNull(),
  unitPrice: decimal("unit_price", { precision: 10, scale: 2 }).notNull(),
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
});

export const insertOrderSchema = createInsertSchema(orders, {
  type: z.enum(['commercial', 'ecommerce']),
  status: z.enum(['en_preparation', 'en_cours_de_livraison', 'livre', 'annule']).optional(),
  totalAmount: z.string().regex(/^\d+(\.\d{1,2})?$/),
  shippingAddress: z.string().min(1),
}).omit({ id: true, orderNumber: true, createdAt: true, updatedAt: true });

export const insertOrderItemSchema = createInsertSchema(orderItems, {
  quantity: z.number().int().min(1),
  unitPrice: z.string().regex(/^\d+(\.\d{1,2})?$/),
  subtotal: z.string().regex(/^\d+(\.\d{1,2})?$/),
}).omit({ id: true });

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;

// ============================================
// DELIVERIES
// ============================================

export type DeliveryStatus = 'assigned' | 'pris_en_charge' | 'en_route' | 'livre';

export const deliveries = pgTable("deliveries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").notNull().references(() => orders.id, { onDelete: 'cascade' }),
  driverId: varchar("driver_id").references(() => users.id),
  status: varchar("status", { length: 50 }).notNull().$type<DeliveryStatus>().default('assigned'),
  pickupAddress: text("pickup_address").notNull(),
  deliveryAddress: text("delivery_address").notNull(),
  proofPhotoUrl: varchar("proof_photo_url", { length: 500 }),
  signatureData: text("signature_data"), // Base64 encoded signature
  notes: text("notes"),
  estimatedDistance: decimal("estimated_distance", { precision: 8, scale: 2 }), // in KM
  actualDistance: decimal("actual_distance", { precision: 8, scale: 2 }), // in KM
  assignedAt: timestamp("assigned_at"),
  pickedUpAt: timestamp("picked_up_at"),
  inRouteAt: timestamp("in_route_at"),
  deliveredAt: timestamp("delivered_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertDeliverySchema = createInsertSchema(deliveries, {
  status: z.enum(['assigned', 'pris_en_charge', 'en_route', 'livre']).optional(),
  pickupAddress: z.string().min(1),
  deliveryAddress: z.string().min(1),
}).omit({ id: true, createdAt: true, updatedAt: true });

export type InsertDelivery = z.infer<typeof insertDeliverySchema>;
export type Delivery = typeof deliveries.$inferSelect;

// ============================================
// MESSAGES & COMMUNICATION
// ============================================

export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  senderId: varchar("sender_id").notNull().references(() => users.id),
  recipientId: varchar("recipient_id").notNull().references(() => users.id),
  subject: varchar("subject", { length: 255 }),
  content: text("content").notNull(),
  isRead: boolean("is_read").default(false).notNull(),
  relatedOrderId: varchar("related_order_id").references(() => orders.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertMessageSchema = createInsertSchema(messages, {
  subject: z.string().max(255).optional(),
  content: z.string().min(1),
}).omit({ id: true, createdAt: true });

export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Message = typeof messages.$inferSelect;

// ============================================
// CUSTOMER SUPPORT TICKETS
// ============================================

export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';

export const supportTickets = pgTable("support_tickets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ticketNumber: varchar("ticket_number", { length: 50 }).notNull().unique(),
  userId: varchar("user_id").notNull().references(() => users.id),
  assignedToId: varchar("assigned_to_id").references(() => users.id), // Chargé clientèle
  subject: varchar("subject", { length: 255 }).notNull(),
  description: text("description").notNull(),
  status: varchar("status", { length: 50 }).notNull().$type<TicketStatus>().default('open'),
  priority: varchar("priority", { length: 20 }).notNull().$type<TicketPriority>().default('medium'),
  category: varchar("category", { length: 100 }),
  relatedOrderId: varchar("related_order_id").references(() => orders.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  resolvedAt: timestamp("resolved_at"),
});

export const ticketReplies = pgTable("ticket_replies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ticketId: varchar("ticket_id").notNull().references(() => supportTickets.id, { onDelete: 'cascade' }),
  userId: varchar("user_id").notNull().references(() => users.id),
  content: text("content").notNull(),
  isInternal: boolean("is_internal").default(false).notNull(), // Internal notes for staff
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSupportTicketSchema = createInsertSchema(supportTickets, {
  subject: z.string().min(1).max(255),
  description: z.string().min(1),
  status: z.enum(['open', 'in_progress', 'resolved', 'closed']).optional(),
  priority: z.enum(['low', 'medium', 'high', 'urgent']).optional(),
}).omit({ id: true, ticketNumber: true, createdAt: true, updatedAt: true });

export const insertTicketReplySchema = createInsertSchema(ticketReplies, {
  content: z.string().min(1),
}).omit({ id: true, createdAt: true });

export type InsertSupportTicket = z.infer<typeof insertSupportTicketSchema>;
export type SupportTicket = typeof supportTickets.$inferSelect;
export type TicketReply = typeof ticketReplies.$inferSelect;

// ============================================
// REVIEWS & RATINGS
// ============================================

export type ReviewType = 'product' | 'merchant' | 'driver';

export const reviews = pgTable("reviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  reviewerId: varchar("reviewer_id").notNull().references(() => users.id),
  type: varchar("type", { length: 20 }).notNull().$type<ReviewType>(),
  targetId: varchar("target_id").notNull(), // Product ID, Merchant ID, or Driver ID
  orderId: varchar("order_id").references(() => orders.id),
  rating: integer("rating").notNull(), // 1-5 stars
  comment: text("comment"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertReviewSchema = createInsertSchema(reviews, {
  type: z.enum(['product', 'merchant', 'driver']),
  rating: z.number().int().min(1).max(5),
  comment: z.string().optional(),
}).omit({ id: true, createdAt: true });

export type InsertReview = z.infer<typeof insertReviewSchema>;
export type Review = typeof reviews.$inferSelect;

// ============================================
// PAYMENTS
// ============================================

export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';
export type PaymentMethod = 'paypal' | 'stripe' | 'cash';

export const payments = pgTable("payments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").notNull().references(() => orders.id, { onDelete: 'cascade' }),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  method: varchar("method", { length: 50 }).notNull().$type<PaymentMethod>(),
  status: varchar("status", { length: 50 }).notNull().$type<PaymentStatus>().default('pending'),
  transactionId: varchar("transaction_id", { length: 255 }), // External payment provider ID
  paymentData: jsonb("payment_data"), // Additional payment metadata
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertPaymentSchema = createInsertSchema(payments, {
  amount: z.string().regex(/^\d+(\.\d{1,2})?$/),
  method: z.enum(['paypal', 'stripe', 'cash']),
  status: z.enum(['pending', 'completed', 'failed', 'refunded']).optional(),
}).omit({ id: true, createdAt: true, updatedAt: true });

export type InsertPayment = z.infer<typeof insertPaymentSchema>;
export type Payment = typeof payments.$inferSelect;

// ============================================
// NOTIFICATIONS
// ============================================

export type NotificationType = 'order' | 'delivery' | 'message' | 'review' | 'system';

export const notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  type: varchar("type", { length: 50 }).notNull().$type<NotificationType>(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false).notNull(),
  relatedId: varchar("related_id"), // Order ID, Delivery ID, etc.
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertNotificationSchema = createInsertSchema(notifications, {
  type: z.enum(['order', 'delivery', 'message', 'review', 'system']),
  title: z.string().min(1).max(255),
  message: z.string().min(1),
}).omit({ id: true, createdAt: true });

export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type Notification = typeof notifications.$inferSelect;
