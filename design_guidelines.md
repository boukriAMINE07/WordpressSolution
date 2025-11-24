# Design Guidelines: Multi-Vendor E-Commerce Platform

## Design Approach

**Selected Approach:** Design System with Shopify Admin & Material Design inspiration

**Rationale:** This is a utility-focused, information-dense platform serving 5 distinct user roles with complex dashboards, order management, and data visualization needs. The design must prioritize efficiency, clarity, and role-based workflows over aesthetic experimentation.

**Key Design Principles:**
- **Functional Clarity:** Every element serves a clear purpose
- **Role Differentiation:** Visual cues distinguish user types without confusion
- **Data Hierarchy:** Information density balanced with scanability
- **Workflow Efficiency:** Minimize clicks, maximize productivity

---

## Typography

**Font Families:**
- Primary: Inter (via Google Fonts) - clean, highly legible for data
- Monospace: JetBrains Mono - for order IDs, tracking numbers, codes

**Type Scale:**
- Page Titles: text-3xl font-semibold (dashboards, main pages)
- Section Headers: text-xl font-semibold
- Card Titles: text-lg font-medium
- Body Text: text-base (forms, descriptions, content)
- Labels/Captions: text-sm font-medium (form labels, metadata)
- Helper Text: text-xs (timestamps, hints, secondary info)
- Data Tables: text-sm (table content for density)

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8 for consistency
- Component padding: p-4, p-6
- Section spacing: mb-6, mb-8
- Card spacing: p-6
- Form field spacing: space-y-4
- Grid gaps: gap-4, gap-6

**Container Strategy:**
- Dashboard Shell: Full viewport with fixed sidebar
- Content Area: max-w-7xl mx-auto px-6
- Cards/Panels: w-full with internal padding
- Forms: max-w-2xl for optimal input experience

---

## Component Library

### Navigation & Shell

**Sidebar Navigation (Desktop):**
- Fixed left sidebar, w-64
- Logo/branding at top (h-16)
- Role indicator badge below logo
- Navigation items with icons (from Heroicons)
- Active state with subtle background
- Logout at bottom

**Top Bar:**
- Fixed header with shadow
- Notifications bell icon (badge for count)
- Messages icon (badge for unread)
- User profile dropdown (right-aligned)
- Breadcrumb navigation for deep pages

**Mobile Navigation:**
- Hamburger menu triggering slide-out drawer
- Bottom navigation bar for primary actions (Livreurs)

### Dashboard Components

**Stat Cards:**
- Grid layout (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Each card: rounded-lg border p-6
- Icon + label + large number + trend indicator
- Different icons per metric type

**Data Tables:**
- Striped rows for readability (alternate subtle background)
- Sticky header on scroll
- Action buttons (icons) in rightmost column
- Status badges with appropriate visual weight
- Pagination at bottom
- Search/filter bar above table

**Order Status Flow:**
- Horizontal stepper/progress indicator
- Clear active/completed/pending states
- Icons for each stage
- Connecting lines between steps

### Forms & Inputs

**Form Structure:**
- Labels above inputs (font-medium text-sm)
- Full-width inputs with consistent height (h-10)
- Border styling with focus states
- Helper text below inputs (text-xs)
- Error states with red accent
- Required field indicators

**Input Types:**
- Text inputs: rounded-md border px-3
- Selects: Custom styled dropdowns
- File upload: Drag-and-drop zones for delivery photos
- Checkboxes/Radio: Custom styled for consistency
- Date pickers: Calendar widget
- Rich text: For product descriptions (merchants)

### Cards & Panels

**Product Cards (Storefront):**
- Image at top (aspect-ratio-square)
- Title, price, supplier name
- Stock indicator
- Action button (Add to Cart / Select Product)

**Order Cards:**
- Header: Order ID + Status badge + Date
- Body: Item list, quantities, prices
- Footer: Total + Action buttons
- Expandable for details

**Message Threads:**
- Chat-like interface
- Sender avatar + name + timestamp
- Messages grouped by sender
- Input box at bottom, sticky

### Buttons & Actions

**Primary Actions:**
- Solid background, rounded-md
- Clear hover/active states
- Icons when contextually helpful
- Disabled state when applicable

**Secondary Actions:**
- Border style (outlined)
- Same sizing as primary

**Icon Buttons:**
- For table actions, toolbars
- Size: h-8 w-8 or h-10 w-10
- Tooltips on hover

**Action Menus:**
- Dropdown for multiple actions
- Three-dot icon trigger

### Notifications & Alerts

**Toast Notifications:**
- Slide in from top-right
- Success (green accent), Error (red), Info (blue), Warning (yellow)
- Auto-dismiss after 4s
- Closeable

**Inline Alerts:**
- Banner style for form errors or important messages
- Icon + message + optional action

### Data Visualization

**Charts (Admin/Merchant Dashboards):**
- Line charts: Revenue over time
- Bar charts: Order volumes
- Pie charts: Product category distribution
- Keep minimal, focus on data clarity

### Delivery-Specific Components

**Map Integration:**
- Full-width map view
- Route overlay
- Delivery pins with status colors
- Current location indicator
- Directions panel alongside map

**Proof of Delivery:**
- Photo upload preview
- Signature canvas (touch-friendly)
- Timestamp capture
- Submit button

### Role-Specific Dashboard Layouts

**Fournisseur Dashboard:**
- Stat cards: Total products, Active merchants, Revenue, Pending orders
- Recent orders table
- Low stock alerts panel
- Quick actions: Add product, View inventory

**Commerçant Dashboard:**
- Stat cards: Total sales, Active orders, Delivery performance, Customer satisfaction
- Orders table (tabs: All, Pending, In Progress, Delivered)
- Product catalog browser
- Top selling products panel

**Livreur Dashboard:**
- Map-first layout (primary viewport)
- Assigned deliveries list (sidebar or bottom sheet)
- Quick status update buttons
- Today's stats: Deliveries completed, Distance, Earnings

**Client Interface:**
- Storefront: Product grid with filters/search
- Cart: Sticky cart icon with count
- Order tracking: Timeline view with real-time updates
- Order history: Card-based list

**Chargé Clientèle Dashboard:**
- Ticket queue table (priority sorting)
- Quick stats: Open tickets, Response time, Resolution rate
- Conversation view (split panel: list + detail)
- Filter by user type/issue category

---

## Images

**Hero Image:** No traditional hero - this is a utility platform, not a marketing site

**Product Images:**
- Square aspect ratio (1:1) for consistency
- Placeholder: "https://placehold.co/400x400/e2e8f0/64748b?text=Product"
- Support multiple images per product (gallery)

**User Avatars:**
- Circular, consistent size (h-8 w-8 for small, h-12 w-12 for profiles)
- Placeholder: "https://placehold.co/100x100/e2e8f0/64748b?text=[Initial]"

**Delivery Photos:**
- Proof of delivery uploads
- Thumbnail + full-size view modal

**Empty States:**
- Illustration + helpful text when no data (e.g., no orders yet)
- Simple, not distracting

---

## Responsive Behavior

**Desktop (lg+):** Full sidebar + content area
**Tablet (md):** Collapsible sidebar or off-canvas
**Mobile (base):** Bottom navigation for key actions (Livreur), hamburger menu for others, stacked layouts, touch-friendly buttons (min h-12)

---

## Animation & Interaction

**Minimal, Purposeful Animations:**
- Smooth page transitions (fade)
- Dropdown menus: slide down (150ms)
- Modal overlays: fade in background + scale content
- Loading states: Subtle spinners, skeleton screens for tables
- No decorative animations

---

## Accessibility

- Focus indicators on all interactive elements
- ARIA labels for icon buttons
- Keyboard navigation support
- Color contrast WCAG AA minimum
- Screen reader friendly table structures
- Form validation with clear error messages