# Zap - Context & Overview

## Project Summary
Zap is a mobile-first bar ordering application that allows customers to browse venues, view menus, customize drinks, and place orders without waiting at the bar. The app provides a seamless ordering experience across iOS, Android, and web platforms.

## Problem Statement
Bar patrons waste time pushing, shoving, and waiting to order drinks. Zap solves this by:
- Enabling digital ordering from anywhere in the venue
- Allowing detailed drink customization
- Providing real-time order status notifications
- Guiding customers to the right bartender for pickup

## Tech Stack
- **Frontend**: Expo (React Native) with TypeScript
- **Backend**: Supabase (PostgreSQL, Auth, Real-time, Edge Functions)
- **Animations**: React Native Reanimated
- **Navigation**: Expo Router (file-based routing)
- **Storage**: Expo SecureStore (iOS/Android), AsyncStorage (Web)
- **Styling**: TBD (likely Tailwind/NativeWind or StyleSheet)

## Core Features

### 1. Browse Without Auth
- Users can browse venues and menu items without logging in
- Public access to venue details, menu categories, and items
- Users can configure drinks and add items to cart

### 2. Authentication (Required for Checkout)
- Email/password authentication
- Optional phone authentication
- Session persistence across app restarts
- Secure token storage using platform-appropriate methods

### 3. Menu System
- Venues have menu categories (Cocktails, Beer & Wine, Non-Alcoholic, etc.)
- Menu items belong to categories
- Each item can have multiple modifiers:
  - **Addons**: Extra ingredients (e.g., "Extra Mint" +$0.50)
  - **Upgrades**: Premium options (e.g., "Top Shelf" +$2.00)
  - **Size**: Portions (e.g., "Make it a Double" +$6.00)
  - **Preferences**: Free customizations (e.g., "Less Sweet")

### 4. Order Flow
1. Browse venues ’ Select venue
2. View menu ’ Select items
3. Configure each item (modifiers)
4. Add to cart (no auth required)
5. Proceed to checkout (auth required)
6. Payment processing
7. Real-time order status updates
8. Pickup notification with bartender location

## Database Schema

### Key Tables
- `venues`: Bar/restaurant locations
- `menu_categories`: Category groupings (Cocktails, Beer, etc.)
- `menu_items`: Individual drinks/items
- `item_modifiers`: Customization options
- `orders`: Customer orders
- `order_items`: Items within orders
- `order_item_modifiers`: Selected modifiers for order items
- `user_profiles`: Extended user data

### Security (RLS Policies)
- Public read access to venues, categories, items, and modifiers
- Users can only read/write their own orders
- Users can only access their own profile

See [DATABASE.md](./DATABASE.md) for complete schema details.

## Project Structure
```
/app              - Expo Router screens (file-based routing)
/components       - Reusable UI components
/lib              - Supabase client, utilities
/hooks            - Custom React hooks
/constants        - App constants, theme
/assets           - Images, fonts
/supabase         - Database migrations and seed data
  /migrations     - SQL migration files
  seed.sql        - Initial data (The Pool Hall menu)
/docs             - Documentation
```

## Current Status

### Completed
-  Supabase project initialization
-  Database schema design and migration
-  Row Level Security policies
-  Seed data for The Pool Hall at Red Rooster Overtown
-  Supabase client configuration
-  Core dependencies installed

### Next Steps
- =2 Deploy Supabase project to cloud
- =2 Configure authentication providers
- =2 Build UI components (venue list, menu grid, item cards)
- =2 Implement cart/order state management
- =2 Create checkout flow
- =2 Add payment integration
- =2 Implement real-time order status updates
- =2 Build notification system
- =2 Design and implement animations with Reanimated

## Development Commands

```bash
# Install dependencies
npm install

# Start Expo dev server
npx expo start

# Start local Supabase (requires Docker)
supabase start

# Run migrations
supabase db reset

# Generate TypeScript types from Supabase
supabase gen types typescript --local > lib/database.types.ts

# Create new migration
supabase migration new <migration_name>
```

## Environment Setup
1. Copy `.env.example` to `.env`
2. Add your Supabase URL and anon key
3. Configure authentication providers in Supabase dashboard

## Sample Data
The Pool Hall at Red Rooster Overtown has been seeded with:
- 8 cocktails (Mojito, Old Fashioned, Margarita, etc.)
- 5 beers and wines
- 4 non-alcoholic beverages
- Multiple modifiers per drink (40+ total modifiers)

## Key Design Decisions

### Why Supabase?
- Built-in authentication with minimal setup
- Real-time subscriptions for order status
- PostgreSQL with Row Level Security
- Edge Functions for custom backend logic
- Easy scaling

### Why Expo?
- Universal app development (iOS, Android, Web)
- Over-the-air updates
- Excellent developer experience
- Rich ecosystem of libraries
- Simplified native API access

### Why Reanimated?
- Performant 60fps animations on native threads
- Gesture-based interactions
- Smooth transitions between screens
- Best-in-class animation library for React Native

## Resources
- [Expo Docs](https://docs.expo.dev/)
- [Supabase Docs](https://supabase.com/docs)
- [Reanimated Docs](https://docs.swmansion.com/react-native-reanimated/)
- [Expo Router Docs](https://docs.expo.dev/router/introduction/)

## Future Enhancements
- QR code scanning for instant venue access
- Loyalty rewards program
- Social features (split bills, group orders)
- Bartender/venue admin dashboard
- Analytics and insights
- Multiple payment methods
- Tip customization
- Order history and favorites
