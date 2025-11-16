# Zap - Feature Specifications

## Core User Flows

### 1. Browse Venues (No Auth Required)
**User Story**: As a potential customer, I want to browse available venues and their menus without creating an account.

**Flow**:
1. App opens to venue list screen
2. User sees list of active venues with:
   - Venue name
   - Address
   - Cover image
   - Brief description
3. User taps a venue to view details

**Acceptance Criteria**:
- [ ] Venue list displays all active venues
- [ ] Venues are sorted alphabetically
- [ ] Each venue card shows name, address, and image
- [ ] Tapping a venue navigates to venue detail screen
- [ ] Works without authentication

---

### 2. View Menu (No Auth Required)
**User Story**: As a customer, I want to view the menu for a specific venue.

**Flow**:
1. User is on venue detail screen
2. Menu items are organized by category (Cocktails, Beer & Wine, etc.)
3. Each item shows:
   - Name
   - Description
   - Base price
   - Optional image
4. User can tap an item to view details and customize

**Acceptance Criteria**:
- [ ] Menu items grouped by category
- [ ] Categories displayed in correct order
- [ ] Items show name, description, and price
- [ ] Only available items are shown
- [ ] Tapping an item opens customization modal
- [ ] Works without authentication

---

### 3. Customize & Add to Cart (No Auth Required)
**User Story**: As a customer, I want to customize my drink before adding it to my cart.

**Flow**:
1. User taps a menu item
2. Item customization screen appears showing:
   - Item details (name, description, base price)
   - Available modifiers grouped by type:
     - Addons (Extra Mint, Add Strawberry, etc.)
     - Upgrades (Top Shelf, Premium, etc.)
     - Size (Single, Double)
     - Preferences (Sugar level, etc.)
3. User selects desired modifiers
4. Price updates dynamically
5. User adjusts quantity
6. User taps "Add to Cart"
7. Item added to cart with selected modifiers

**Acceptance Criteria**:
- [ ] All active modifiers for item are displayed
- [ ] Modifiers grouped by type
- [ ] Price updates as modifiers are selected
- [ ] Quantity can be adjusted (1-10)
- [ ] Total price shows base + modifiers × quantity
- [ ] Cart persists when app is closed
- [ ] Works without authentication

---

### 4. View Cart (No Auth Required)
**User Story**: As a customer, I want to review my cart before checkout.

**Flow**:
1. User taps cart icon (shows item count badge)
2. Cart screen displays:
   - All items with selected modifiers
   - Individual item prices
   - Subtotal
3. User can:
   - Remove items
   - Edit item (change modifiers/quantity)
   - Continue shopping
   - Proceed to checkout

**Acceptance Criteria**:
- [ ] Cart badge shows total item count
- [ ] Each cart item displays name, modifiers, quantity, price
- [ ] Subtotal calculated correctly
- [ ] Items can be removed or edited
- [ ] "Checkout" button visible
- [ ] Empty cart shows appropriate message
- [ ] Works without authentication

---

### 5. Checkout & Authentication (Auth Required)
**User Story**: As a customer, I want to complete my order securely.

**Flow (Not Authenticated)**:
1. User taps "Checkout"
2. Auth modal appears with options:
   - Sign in with email/password
   - Sign up with email/password
   - (Optional) Sign in with phone
3. User creates account or signs in
4. Returns to checkout flow

**Flow (Authenticated)**:
1. User taps "Checkout"
2. Checkout screen displays:
   - Order summary (items, modifiers, subtotal)
   - Tax calculation
   - Tip options (15%, 18%, 20%, Custom)
   - Total
   - Special instructions field
   - Payment method
3. User completes payment
4. Order is submitted
5. User sees order confirmation with:
   - Order number
   - Estimated ready time
   - Pickup instructions

**Acceptance Criteria**:
- [ ] Unauthenticated users prompted to sign in
- [ ] Auth modal supports email/password signup and signin
- [ ] Session persists after signup
- [ ] Tax calculated correctly (based on venue location)
- [ ] Tip options provided with custom input
- [ ] Special instructions optional
- [ ] Payment integration (Stripe/Square)
- [ ] Order confirmation screen with details
- [ ] Order saved to database with all items and modifiers

---

### 6. Order Status & Notifications
**User Story**: As a customer, I want to know when my order is ready.

**Flow**:
1. After order placement, user sees "My Orders" tab
2. Current order shows status:
   - **Paid**: Payment confirmed
   - **Preparing**: Bartender making drinks
   - **Ready**: Order ready for pickup
3. Real-time status updates via:
   - In-app notifications
   - Push notifications (if enabled)
4. When ready, notification shows:
   - Order number
   - Pickup location/bartender
   - Call-to-action: "View Order"
5. User navigates to venue
6. Shows order screen to bartender
7. Picks up order

**Acceptance Criteria**:
- [ ] Order status updates in real-time
- [ ] Push notifications sent on status change
- [ ] Notification tapping opens order detail
- [ ] Order detail shows items, status, and pickup info
- [ ] Order screen has large, scannable order number
- [ ] Past orders visible in order history

---

## Feature Specifications

### Authentication

#### Email/Password
- Sign up with email, password, and optional display name
- Email verification (optional, configurable)
- Password reset flow
- Secure password requirements (min 8 chars)

#### Phone (Optional)
- Sign up with phone number
- SMS verification code
- OTP-based authentication via Twilio

#### Session Management
- Auto-refresh tokens
- Secure token storage (SecureStore on native, localStorage on web)
- Persistent sessions across app restarts
- Sign out functionality

---

### Menu System

#### Categories
- Display order configurable
- Can be enabled/disabled per venue
- Show/hide based on availability

#### Menu Items
- Support for item images
- Markdown-style descriptions
- Availability toggle (in stock vs. out of stock)
- Display order within category

#### Modifiers
- Four types: addon, upgrade, preference, size
- Price adjustments (positive, negative, or zero)
- Multiple modifiers can be selected per item
- Display order configurable

---

### Cart Management

#### Local Storage
- Cart persists between sessions
- Stored in AsyncStorage (not server)
- Cleared after successful order

#### Validation
- Check item availability before checkout
- Validate prices haven't changed
- Ensure modifiers still active

#### Cart Actions
- Add item with modifiers
- Remove item
- Update quantity (1-10 limit)
- Edit item (modify selections)
- Clear entire cart

---

### Order Management

#### Order Creation
- Capture user ID, venue ID
- Snapshot item names and prices (immutable)
- Store selected modifiers
- Calculate subtotal, tax, tip, total
- Save special instructions

#### Order Statuses
1. **Pending**: Pre-payment (shouldn't occur with current flow)
2. **Paid**: Payment confirmed, queued
3. **Preparing**: Bartender started making drinks
4. **Ready**: Order ready for pickup
5. **Completed**: Customer picked up
6. **Cancelled**: Order cancelled

#### Status Transitions
- Paid ’ Preparing (bartender starts)
- Preparing ’ Ready (drinks finished)
- Ready ’ Completed (customer confirms pickup)
- Any ’ Cancelled (manual cancellation)

---

### Payments

#### Integration Options
- Stripe (recommended)
- Square
- PayPal (future)

#### Payment Flow
1. Customer enters payment details at checkout
2. Payment processed via Stripe/Square
3. On success, order status set to "Paid"
4. On failure, show error and retry option

#### Security
- No card details stored in app database
- PCI compliance via payment provider
- Use Stripe Elements or Square SDK

---

### Notifications

#### Push Notifications
- Powered by Expo Notifications
- Device token stored per user
- Sent on order status changes
- Deep link to order detail

#### Notification Types
1. **Order Confirmed**: "Your order is confirmed!"
2. **Order Preparing**: "Your drinks are being made..."
3. **Order Ready**: "Your order is ready for pickup!"
4. **Order Completed**: "Thanks for using Zap!"

#### Notification Settings
- User can enable/disable push notifications
- Configurable per notification type

---

### User Profile

#### Profile Fields
- Display name
- Email (from auth.users)
- Phone number
- Avatar (uploaded image)

#### Profile Actions
- Edit display name
- Update phone number
- Upload/change avatar
- Change password
- Delete account

---

## Future Features (V2+)

### QR Code Scanning
- Scan QR code at venue to auto-select venue
- Skip venue list, go straight to menu
- Pre-fill venue ID in order

### Group Orders
- Create shared cart
- Multiple users add items
- One person pays or split payment

### Favorites
- Save favorite items
- Quick reorder from favorites
- Customize and save as template

### Loyalty Program
- Earn points per order
- Redeem points for discounts
- Tiered rewards (Bronze, Silver, Gold)

### Order History
- View past orders
- Reorder with one tap
- Export receipts

### Venue Features
- Operating hours with auto-disable
- Busy indicators (order volume)
- Estimated wait times
- Special menu (happy hour, etc.)

### Social Features
- Share orders with friends
- Rate and review drinks
- See popular items

### Admin Dashboard (Venue Staff)
- View incoming orders in real-time
- Update order status
- Manage menu items and modifiers
- View analytics (sales, popular items)
- Customer notifications

### Analytics
- Track popular items
- Sales reports
- Customer behavior insights
- Revenue analytics

---

## Animations & Interactions (Reanimated)

### Planned Animations
- **Venue List**: Fade-in on load, stagger effect
- **Menu Grid**: Animated entrance when category changes
- **Add to Cart**: Bounce animation, item flies to cart icon
- **Cart Badge**: Pulse on new item added
- **Checkout**: Slide-up modal with spring animation
- **Order Status**: Progress bar with smooth transitions
- **Pull to Refresh**: Custom refresh indicator

### Gestures
- Swipe to remove item from cart
- Pan to adjust quantity slider
- Long press for item quick actions

---

## Accessibility

### Requirements
- Proper semantic labels for screen readers
- Sufficient color contrast (WCAG AA)
- Tap targets min 44x44 points
- Keyboard navigation (web)
- VoiceOver support (iOS)
- TalkBack support (Android)

---

## Performance Goals

### Load Times
- Venue list: < 1 second
- Menu items: < 1 second
- Cart operations: < 100ms
- Checkout: < 2 seconds

### Offline Support
- Cache venue and menu data
- Queue orders when offline
- Sync when connection restored

### Animations
- 60fps for all animations
- Smooth scrolling on lists
- No jank during transitions
