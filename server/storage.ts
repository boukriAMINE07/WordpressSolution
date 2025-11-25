import {
  users,
  products,
  productCategories,
  merchantProducts,
  orders,
  orderItems,
  deliveries,
  messages,
  supportTickets,
  ticketReplies,
  reviews,
  payments,
  notifications,
  type User,
  type UpsertUser,
  type Product,
  type InsertProduct,
  type ProductCategory,
  type MerchantProduct,
  type InsertMerchantProduct,
  type Order,
  type InsertOrder,
  type OrderItem,
  type InsertOrderItem,
  type Delivery,
  type InsertDelivery,
  type Message,
  type InsertMessage,
  type SupportTicket,
  type InsertSupportTicket,
  type TicketReply,
  type InsertTicketReply,
  type Review,
  type InsertReview,
  type Payment,
  type InsertPayment,
  type Notification,
  type InsertNotification,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, sql } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUser(id: string, data: Partial<UpsertUser>): Promise<User | undefined>;

  // Product operations
  getProducts(supplierId?: string): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, data: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;

  // Category operations
  getCategories(): Promise<ProductCategory[]>;
  getCategory(id: string): Promise<ProductCategory | undefined>;
  createCategory(data: { name: string; description?: string }): Promise<ProductCategory>;
  updateCategory(id: string, data: { name?: string; description?: string }): Promise<ProductCategory | undefined>;
  deleteCategory(id: string): Promise<boolean>;

  // Merchant product operations
  getMerchantProducts(merchantId: string): Promise<Array<MerchantProduct & { product: Product }>>;
  createMerchantProduct(data: InsertMerchantProduct): Promise<MerchantProduct>;
  updateMerchantProduct(id: string, data: Partial<InsertMerchantProduct>): Promise<MerchantProduct | undefined>;

  // Order operations
  getOrders(userId: string, userRole: string): Promise<Order[]>;
  getOrder(id: string): Promise<(Order & { items: OrderItem[] }) | undefined>;
  createOrder(order: InsertOrder, items: InsertOrderItem[]): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
  cancelOrder(id: string): Promise<Order | undefined>;

  // Delivery operations
  getDeliveries(driverId?: string): Promise<Delivery[]>;
  getDelivery(id: string): Promise<Delivery | undefined>;
  createDelivery(delivery: InsertDelivery): Promise<Delivery>;
  updateDeliveryStatus(id: string, status: string, data?: Partial<InsertDelivery>): Promise<Delivery | undefined>;

  // Message operations
  getMessages(userId: string): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  markMessageAsRead(id: string): Promise<Message | undefined>;

  // Support ticket operations
  getTickets(userId?: string, role?: string): Promise<SupportTicket[]>;
  getTicket(id: string): Promise<(SupportTicket & { replies: TicketReply[] }) | undefined>;
  createTicket(ticket: InsertSupportTicket): Promise<SupportTicket>;
  updateTicket(id: string, data: Partial<InsertSupportTicket>): Promise<SupportTicket | undefined>;
  createTicketReply(reply: InsertTicketReply): Promise<TicketReply>;

  // Review operations
  getReviews(targetId: string, type: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;

  // Payment operations
  createPayment(payment: InsertPayment): Promise<Payment>;
  updatePayment(id: string, status: string, transactionId?: string): Promise<Payment | undefined>;

  // Notification operations
  getNotifications(userId: string): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  markNotificationAsRead(id: string): Promise<Notification | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).orderBy(users.createdAt);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUser(id: string, data: Partial<UpsertUser>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  // Product operations
  async getProducts(supplierId?: string): Promise<Product[]> {
    if (supplierId) {
      return await db.select().from(products).where(eq(products.supplierId, supplierId));
    }
    return await db.select().from(products).where(eq(products.isActive, true));
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createProduct(productData: InsertProduct): Promise<Product> {
    const [product] = await db.insert(products).values(productData).returning();
    return product;
  }

  async updateProduct(id: string, data: Partial<InsertProduct>): Promise<Product | undefined> {
    const [product] = await db
      .update(products)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(products.id, id))
      .returning();
    return product;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const result = await db.update(products).set({ isActive: false }).where(eq(products.id, id));
    return true;
  }

  // Category operations
  async getCategories(): Promise<ProductCategory[]> {
    return await db.select().from(productCategories).orderBy(productCategories.name);
  }

  async getCategory(id: string): Promise<ProductCategory | undefined> {
    const [category] = await db.select().from(productCategories).where(eq(productCategories.id, id));
    return category;
  }

  async createCategory(data: { name: string; description?: string }): Promise<ProductCategory> {
    const [category] = await db.insert(productCategories).values(data).returning();
    return category;
  }

  async updateCategory(id: string, data: { name?: string; description?: string }): Promise<ProductCategory | undefined> {
    const [category] = await db.update(productCategories).set(data).where(eq(productCategories.id, id)).returning();
    return category;
  }

  async deleteCategory(id: string): Promise<boolean> {
    await db.delete(productCategories).where(eq(productCategories.id, id));
    return true;
  }

  // Merchant product operations
  async getMerchantProducts(merchantId: string): Promise<Array<MerchantProduct & { product: Product }>> {
    const results = await db
      .select()
      .from(merchantProducts)
      .leftJoin(products, eq(merchantProducts.productId, products.id))
      .where(eq(merchantProducts.merchantId, merchantId));
    
    return results.map(r => ({ ...r.merchant_products, product: r.products! }));
  }

  async createMerchantProduct(data: InsertMerchantProduct): Promise<MerchantProduct> {
    const [merchantProduct] = await db.insert(merchantProducts).values(data).returning();
    return merchantProduct;
  }

  async updateMerchantProduct(id: string, data: Partial<InsertMerchantProduct>): Promise<MerchantProduct | undefined> {
    const [merchantProduct] = await db
      .update(merchantProducts)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(merchantProducts.id, id))
      .returning();
    return merchantProduct;
  }

  // Order operations
  async getOrders(userId: string, userRole: string): Promise<Order[]> {
    if (userRole === 'fournisseur') {
      return await db.select().from(orders).where(eq(orders.sellerId, userId)).orderBy(desc(orders.createdAt));
    } else if (userRole === 'commercant') {
      // Get both orders where they are buyer or seller
      const buyerOrders = await db.select().from(orders).where(eq(orders.buyerId, userId));
      const sellerOrders = await db.select().from(orders).where(eq(orders.sellerId, userId));
      return [...buyerOrders, ...sellerOrders].sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    } else {
      return await db.select().from(orders).where(eq(orders.buyerId, userId)).orderBy(desc(orders.createdAt));
    }
  }

  async getOrder(id: string): Promise<(Order & { items: OrderItem[] }) | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    if (!order) return undefined;
    
    const items = await db.select().from(orderItems).where(eq(orderItems.orderId, id));
    return { ...order, items };
  }

  async createOrder(orderData: InsertOrder, items: InsertOrderItem[]): Promise<Order> {
    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substring(7).toUpperCase()}`;
    
    const [order] = await db.insert(orders).values({
      ...orderData,
      orderNumber,
    }).returning();

    // Insert order items
    if (items.length > 0) {
      await db.insert(orderItems).values(
        items.map(item => ({ ...item, orderId: order.id }))
      );
    }

    // Update stock for each product
    for (const item of items) {
      await db.execute(sql`
        UPDATE ${products}
        SET stock = stock - ${item.quantity}
        WHERE id = ${item.productId}
        AND stock >= ${item.quantity}
      `);
    }

    return order;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    // Prevent modification if in delivery or delivered
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    if (!order) return undefined;

    if (order.status === 'en_cours_de_livraison' || order.status === 'livre') {
      return undefined;
    }

    const canModify = status === 'en_preparation';
    const [updated] = await db
      .update(orders)
      .set({ status, canModify, updatedAt: new Date() })
      .where(eq(orders.id, id))
      .returning();
    return updated;
  }

  async cancelOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    if (!order || !order.canModify) return undefined;

    // Restore stock
    const items = await db.select().from(orderItems).where(eq(orderItems.orderId, id));
    for (const item of items) {
      await db.execute(sql`
        UPDATE ${products}
        SET stock = stock + ${item.quantity}
        WHERE id = ${item.productId}
      `);
    }

    const [cancelled] = await db
      .update(orders)
      .set({ status: 'annule', updatedAt: new Date() })
      .where(eq(orders.id, id))
      .returning();
    return cancelled;
  }

  // Delivery operations
  async getDeliveries(driverId?: string): Promise<Delivery[]> {
    if (driverId) {
      return await db.select().from(deliveries).where(eq(deliveries.driverId, driverId)).orderBy(desc(deliveries.createdAt));
    }
    return await db.select().from(deliveries).orderBy(desc(deliveries.createdAt));
  }

  async getDelivery(id: string): Promise<Delivery | undefined> {
    const [delivery] = await db.select().from(deliveries).where(eq(deliveries.id, id));
    return delivery;
  }

  async createDelivery(deliveryData: InsertDelivery): Promise<Delivery> {
    const [delivery] = await db.insert(deliveries).values({
      ...deliveryData,
      assignedAt: new Date(),
    }).returning();
    return delivery;
  }

  async updateDeliveryStatus(id: string, status: string, data?: Partial<InsertDelivery>): Promise<Delivery | undefined> {
    const updateData: any = { status, updatedAt: new Date(), ...data };
    
    if (status === 'pris_en_charge') {
      updateData.pickedUpAt = new Date();
    } else if (status === 'en_route') {
      updateData.inRouteAt = new Date();
    } else if (status === 'livre') {
      updateData.deliveredAt = new Date();
    }

    const [delivery] = await db
      .update(deliveries)
      .set(updateData)
      .where(eq(deliveries.id, id))
      .returning();
    return delivery;
  }

  // Message operations
  async getMessages(userId: string): Promise<Message[]> {
    return await db
      .select()
      .from(messages)
      .where(
        sql`${messages.senderId} = ${userId} OR ${messages.recipientId} = ${userId}`
      )
      .orderBy(desc(messages.createdAt));
  }

  async createMessage(messageData: InsertMessage): Promise<Message> {
    const [message] = await db.insert(messages).values(messageData).returning();
    return message;
  }

  async markMessageAsRead(id: string): Promise<Message | undefined> {
    const [message] = await db
      .update(messages)
      .set({ isRead: true })
      .where(eq(messages.id, id))
      .returning();
    return message;
  }

  // Support ticket operations
  async getTickets(userId?: string, role?: string): Promise<SupportTicket[]> {
    if (role === 'charge_clientele') {
      return await db.select().from(supportTickets).orderBy(desc(supportTickets.createdAt));
    } else if (userId) {
      return await db.select().from(supportTickets).where(eq(supportTickets.userId, userId)).orderBy(desc(supportTickets.createdAt));
    }
    return await db.select().from(supportTickets).orderBy(desc(supportTickets.createdAt));
  }

  async getTicket(id: string): Promise<(SupportTicket & { replies: TicketReply[] }) | undefined> {
    const [ticket] = await db.select().from(supportTickets).where(eq(supportTickets.id, id));
    if (!ticket) return undefined;
    
    const replies = await db.select().from(ticketReplies).where(eq(ticketReplies.ticketId, id)).orderBy(ticketReplies.createdAt);
    return { ...ticket, replies };
  }

  async createTicket(ticketData: InsertSupportTicket): Promise<SupportTicket> {
    const ticketNumber = `TKT-${Date.now()}-${Math.random().toString(36).substring(7).toUpperCase()}`;
    const [ticket] = await db.insert(supportTickets).values({
      ...ticketData,
      ticketNumber,
    }).returning();
    return ticket;
  }

  async updateTicket(id: string, data: Partial<InsertSupportTicket>): Promise<SupportTicket | undefined> {
    const updateData: any = { ...data, updatedAt: new Date() };
    if (data.status === 'resolved') {
      updateData.resolvedAt = new Date();
    }
    
    const [ticket] = await db
      .update(supportTickets)
      .set(updateData)
      .where(eq(supportTickets.id, id))
      .returning();
    return ticket;
  }

  async createTicketReply(replyData: InsertTicketReply): Promise<TicketReply> {
    const [reply] = await db.insert(ticketReplies).values(replyData).returning();
    
    // Update ticket's updatedAt
    await db
      .update(supportTickets)
      .set({ updatedAt: new Date() })
      .where(eq(supportTickets.id, replyData.ticketId));
    
    return reply;
  }

  // Review operations
  async getReviews(targetId: string, type: string): Promise<Review[]> {
    return await db
      .select()
      .from(reviews)
      .where(and(eq(reviews.targetId, targetId), eq(reviews.type, type)))
      .orderBy(desc(reviews.createdAt));
  }

  async createReview(reviewData: InsertReview): Promise<Review> {
    const [review] = await db.insert(reviews).values(reviewData).returning();
    
    // Update average rating and review count for the target
    const allReviews = await this.getReviews(reviewData.targetId, reviewData.type);
    const avgRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    
    if (reviewData.type === 'merchant' || reviewData.type === 'driver') {
      await db
        .update(users)
        .set({
          rating: avgRating.toFixed(2),
          totalReviews: allReviews.length,
        })
        .where(eq(users.id, reviewData.targetId));
    }
    
    return review;
  }

  // Payment operations
  async createPayment(paymentData: InsertPayment): Promise<Payment> {
    const [payment] = await db.insert(payments).values(paymentData).returning();
    return payment;
  }

  async updatePayment(id: string, status: string, transactionId?: string): Promise<Payment | undefined> {
    const [payment] = await db
      .update(payments)
      .set({ status, transactionId, updatedAt: new Date() })
      .where(eq(payments.id, id))
      .returning();
    return payment;
  }

  // Notification operations
  async getNotifications(userId: string): Promise<Notification[]> {
    return await db
      .select()
      .from(notifications)
      .where(eq(notifications.userId, userId))
      .orderBy(desc(notifications.createdAt))
      .limit(50);
  }

  async createNotification(notificationData: InsertNotification): Promise<Notification> {
    const [notification] = await db.insert(notifications).values(notificationData).returning();
    return notification;
  }

  async markNotificationAsRead(id: string): Promise<Notification | undefined> {
    const [notification] = await db
      .update(notifications)
      .set({ isRead: true })
      .where(eq(notifications.id, id))
      .returning();
    return notification;
  }
}

export const storage = new DatabaseStorage();
