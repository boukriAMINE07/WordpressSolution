# Multi-Vendor E-Commerce Platform

A full-stack JavaScript e-commerce platform with 5 user roles (Supplier, Merchant, Delivery Driver, Customer, Support Team), featuring product management, dual order workflows, real-time delivery tracking, internal messaging, PayPal integration, reviews/ratings, and multi-language support (French, English, Arabic).

## 🌍 Live Demo
- **Replit**: [https://your-replit-url.replit.dev](https://your-replit-url.replit.dev)
- **Vercel** (after deployment): [https://your-vercel-app.vercel.app](https://your-vercel-app.vercel.app)

## 📋 Features

### User Roles
1. **Fournisseur (Supplier)** - Manage product catalog, inventory, and supplier orders
2. **Commerçant (Merchant)** - Curate products, run storefront, process customer and supplier orders
3. **Livreur (Delivery Driver)** - Track assigned deliveries, update status, capture proof of delivery
4. **Client (Customer)** - Browse products, place orders, track deliveries, rate and review
5. **Chargé Clientèle (Support Team)** - Manage support tickets, resolve disputes, provide assistance

### Core Features
- ✅ Role-based authentication (Replit Auth + 5 custom roles)
- ✅ Product management with rich details (SKU, brand, specifications, multiple images)
- ✅ Dual order workflows (B2B: Merchant→Supplier, B2C: Customer→Merchant)
- ✅ Real-time delivery tracking and status updates
- ✅ Internal messaging system between platform users
- ✅ Customer support ticket management
- ✅ PayPal payment integration
- ✅ Product reviews and ratings system
- ✅ Invoice generation
- ✅ Stock management with auto-updates
- ✅ Multi-language support (FR/EN/AR with i18next)
- ✅ Responsive design with Tailwind CSS + Shadcn UI

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Shadcn UI** - Component library
- **React Query (TanStack)** - Data fetching and caching
- **React Hook Form** - Form management
- **Wouter** - Routing
- **i18next** - Multi-language support
- **Lucide React** - Icons

### Backend
- **Express.js** - Web server
- **Node.js** - Runtime
- **TypeScript** - Type safety
- **Drizzle ORM** - Database access
- **Zod** - Schema validation

### Database & Authentication
- **PostgreSQL** (Neon) - Database
- **Replit Auth** - Authentication provider
- **OpenID Connect** - OAuth provider
- **Connect-PG-Simple** - Session storage

### Payment
- **PayPal SDK** - Payment processing

### DevOps & Deployment
- **npm** - Package manager
- **Git** - Version control
- **Vercel** - Production hosting (recommended)
- **Replit** - Development environment

## 📦 Installation

### Prerequisites
- Node.js 18+ (or 20)
- npm or yarn
- Git

### Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ecommerce-platform.git
   cd ecommerce-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   DATABASE_URL=postgresql://user:password@localhost:5432/ecommerce

   # Authentication (Replit)
   REPL_ID=your_replit_id
   ISSUER_URL=https://replit.com/oidc
   SESSION_SECRET=your_session_secret_here

   # PayPal
   PAYPAL_CLIENT_ID=your_paypal_client_id
   PAYPAL_CLIENT_SECRET=your_paypal_client_secret

   # Database (individual vars)
   PGHOST=localhost
   PGPORT=5432
   PGUSER=postgres
   PGPASSWORD=your_password
   PGDATABASE=ecommerce
   ```

4. **Set up the database**
   ```bash
   npm run db:push
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5000`

## 📝 Available Scripts

```bash
# Development
npm run dev              # Start dev server with hot reload

# Database
npm run db:push         # Apply schema changes to database
npm run db:push --force # Force apply schema changes

# Building
npm run build           # Build for production

# Type checking
npm run typecheck       # Run TypeScript type checking
```

## 🚀 Deployment

### Option 1: Deploy to Vercel (Recommended)

**Vercel is ideal because:**
- Easy one-click deployment from GitHub
- Automatic deployments on every push
- Built-in environment variable management
- Free tier available
- Excellent performance and scaling

#### Steps:

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/ecommerce-platform.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Select the repository

3. **Configure Environment Variables**
   In Vercel dashboard:
   - Go to Settings → Environment Variables
   - Add all variables from `.env.local`:
     - `DATABASE_URL`
     - `REPL_ID`
     - `ISSUER_URL`
     - `SESSION_SECRET`
     - `PAYPAL_CLIENT_ID`
     - `PAYPAL_CLIENT_SECRET`
     - `PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE`

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app is now live at `https://your-project.vercel.app`

**Note:** If deploying to Vercel, you must use an external PostgreSQL database (Neon recommended):
- Sign up at [neon.tech](https://neon.tech)
- Create a new project
- Copy the connection string as `DATABASE_URL`
- Add it to Vercel environment variables

### Option 2: Deploy to Replit

The project is already running on Replit. To keep it deployed:

1. **Click "Publish"** button in Replit (top right)
2. Your app gets a permanent URL: `https://your-replit-name.replit.dev`
3. It stays available 24/7 on the free plan with community support

### Option 3: Deploy to Railway/Render

Similar to Vercel process:
1. Push to GitHub
2. Connect to Railway or Render
3. Add PostgreSQL database connection
4. Configure environment variables
5. Deploy

## 🔑 Environment Variables

### Required for Development
- `DATABASE_URL` - PostgreSQL connection string
- `SESSION_SECRET` - Secret key for sessions (generate: `openssl rand -base64 32`)
- `REPL_ID` - Your Replit project ID

### Required for Authentication
- `ISSUER_URL` - OpenID provider (default: `https://replit.com/oidc`)

### Required for Payments
- `PAYPAL_CLIENT_ID` - PayPal API client ID
- `PAYPAL_CLIENT_SECRET` - PayPal API secret

### Database Connection (Alternative to DATABASE_URL)
- `PGHOST` - Database host
- `PGPORT` - Database port (default: 5432)
- `PGUSER` - Database user
- `PGPASSWORD` - Database password
- `PGDATABASE` - Database name

## 📂 Project Structure

```
├── client/                    # Frontend (React + Vite)
│   ├── src/
│   │   ├── pages/            # Page components
│   │   ├── components/       # Reusable components
│   │   ├── lib/              # Utilities and hooks
│   │   ├── i18n/             # Translation files
│   │   └── App.tsx           # Main app component
│   └── package.json
├── server/                    # Backend (Express)
│   ├── routes.ts             # API routes
│   ├── storage.ts            # Database operations
│   ├── replitAuth.ts         # Authentication setup
│   ├── paypal.ts             # PayPal integration
│   └── index-dev.ts          # Development entry
├── shared/                    # Shared code
│   └── schema.ts             # Database schema & types
├── drizzle.config.ts         # Database configuration
├── vite.config.ts            # Vite configuration
├── tailwind.config.ts        # Tailwind configuration
└── package.json              # Dependencies
```

## 🗄️ Database Schema

### Core Tables
- `users` - User accounts with roles
- `products` - Product catalog with rich details
- `merchant_products` - Multi-vendor product linking
- `orders` - Customer and B2B orders
- `order_items` - Individual order line items
- `deliveries` - Delivery tracking
- `messages` - Internal messaging
- `support_tickets` - Customer support tickets
- `ticket_replies` - Support ticket responses
- `reviews` - Product and merchant reviews
- `payments` - Payment records
- `notifications` - Real-time notifications
- `sessions` - User session management

## 🌐 Multi-Language Support

The platform supports 3 languages via i18next:
- **French (FR)** - Default language
- **English (EN)**
- **Arabic (AR)**

Translation files are located in `client/src/i18n/locales/`

## 🔐 Security Features

- HTTPS enforced in production
- Secure session management with PostgreSQL backend
- Password hashing for sensitive operations
- Input validation with Zod schemas
- CORS configured for trusted domains
- Environment variables for sensitive data
- SQL injection prevention via ORM

## 📱 API Documentation

### Key Endpoints

**Authentication**
- `GET /api/login` - Initiate login
- `GET /api/callback` - OAuth callback
- `GET /api/logout` - Logout
- `GET /api/auth/user` - Get current user

**Products**
- `GET /api/products` - List active products
- `POST /api/products` - Create product (supplier)
- `PATCH /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

**Orders**
- `GET /api/orders` - List user's orders
- `POST /api/orders` - Create order
- `PATCH /api/orders/:id` - Update order status
- `POST /api/orders/:id/cancel` - Cancel order

**Deliveries**
- `GET /api/deliveries` - List deliveries
- `PATCH /api/deliveries/:id` - Update delivery status

**Payments**
- `POST /api/payments` - Create payment
- `POST /api/payments/callback` - PayPal callback

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Test connection
npm run db:push

# If schema is out of sync, force update
npm run db:push --force
```

### Build Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Port Already in Use
```bash
# Change port in dev server or kill process using port 5000
lsof -i :5000
kill -9 <PID>
```

## 📧 Support

For issues or questions:
1. Check the [GitHub Issues](https://github.com/yourusername/ecommerce-platform/issues)
2. Review environment variable configuration
3. Check logs in `npm run dev` output

## 📄 License

MIT License - see LICENSE file for details

## 👨‍💻 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🎯 Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] AI-powered recommendations
- [ ] Subscription orders
- [ ] Automated inventory sync
- [ ] Multi-currency support
- [ ] Bulk import/export tools
- [ ] API for third-party integrations

## 📞 Contact

- Email: support@ecommerce-platform.local
- Website: [your-website.com](https://your-website.com)
- GitHub: [@yourusername](https://github.com/yourusername)

---

**Happy selling! 🚀**
