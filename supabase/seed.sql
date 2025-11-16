-- Seed data for The Pool Hall at Red Rooster Overtown

-- Insert venue
insert into venues (id, name, slug, address, city, state, zip_code, phone, description, image_url)
values (
  '550e8400-e29b-41d4-a716-446655440000',
  'The Pool Hall at Red Rooster Overtown',
  'pool-hall-red-rooster-overtown',
  '924 NW 2nd Ave',
  'Miami',
  'FL',
  '33136',
  '(305) 400-5245',
  'A vibrant bar and pool hall in the heart of Overtown, Miami. Known for craft cocktails and a lively atmosphere.',
  'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800'
);

-- Insert menu categories
insert into menu_categories (id, venue_id, name, description, display_order) values
  ('650e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440000', 'Cocktails', 'Handcrafted cocktails made with premium spirits', 1),
  ('650e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440000', 'Beer & Wine', 'Curated selection of beers and wines', 2),
  ('650e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440000', 'Non-Alcoholic', 'Refreshing non-alcoholic beverages', 3);

-- Insert cocktails
insert into menu_items (id, category_id, name, description, base_price, display_order) values
  ('750e8400-e29b-41d4-a716-446655440001', '650e8400-e29b-41d4-a716-446655440001', 'Classic Mojito', 'White rum, fresh mint, lime, sugar, soda water', 12.00, 1),
  ('750e8400-e29b-41d4-a716-446655440002', '650e8400-e29b-41d4-a716-446655440001', 'Old Fashioned', 'Bourbon, bitters, sugar, orange peel', 14.00, 2),
  ('750e8400-e29b-41d4-a716-446655440003', '650e8400-e29b-41d4-a716-446655440001', 'Margarita', 'Tequila, lime juice, triple sec, salt rim', 13.00, 3),
  ('750e8400-e29b-41d4-a716-446655440004', '650e8400-e29b-41d4-a716-446655440001', 'Espresso Martini', 'Vodka, coffee liqueur, fresh espresso', 15.00, 4),
  ('750e8400-e29b-41d4-a716-446655440005', '650e8400-e29b-41d4-a716-446655440001', 'Whiskey Sour', 'Bourbon, lemon juice, simple syrup, egg white', 13.00, 5),
  ('750e8400-e29b-41d4-a716-446655440006', '650e8400-e29b-41d4-a716-446655440001', 'Moscow Mule', 'Vodka, ginger beer, lime juice', 12.00, 6),
  ('750e8400-e29b-41d4-a716-446655440007', '650e8400-e29b-41d4-a716-446655440001', 'Negroni', 'Gin, Campari, sweet vermouth', 14.00, 7),
  ('750e8400-e29b-41d4-a716-446655440008', '650e8400-e29b-41d4-a716-446655440001', 'Daiquiri', 'White rum, lime juice, simple syrup', 12.00, 8);

-- Insert beers and wines
insert into menu_items (id, category_id, name, description, base_price, display_order) values
  ('750e8400-e29b-41d4-a716-446655440009', '650e8400-e29b-41d4-a716-446655440002', 'Local IPA', 'Fresh hoppy IPA from local brewery', 8.00, 1),
  ('750e8400-e29b-41d4-a716-446655440010', '650e8400-e29b-41d4-a716-446655440002', 'Premium Lager', 'Crisp and refreshing lager', 7.00, 2),
  ('750e8400-e29b-41d4-a716-446655440011', '650e8400-e29b-41d4-a716-446655440002', 'House Red Wine', 'Smooth red blend', 10.00, 3),
  ('750e8400-e29b-41d4-a716-446655440012', '650e8400-e29b-41d4-a716-446655440002', 'House White Wine', 'Crisp white wine', 10.00, 4),
  ('750e8400-e29b-41d4-a716-446655440013', '650e8400-e29b-41d4-a716-446655440002', 'Prosecco', 'Italian sparkling wine', 12.00, 5);

-- Insert non-alcoholic drinks
insert into menu_items (id, category_id, name, description, base_price, display_order) values
  ('750e8400-e29b-41d4-a716-446655440014', '650e8400-e29b-41d4-a716-446655440003', 'Virgin Mojito', 'Fresh mint, lime, sugar, soda water', 6.00, 1),
  ('750e8400-e29b-41d4-a716-446655440015', '650e8400-e29b-41d4-a716-446655440003', 'Fresh Lemonade', 'House-made lemonade', 5.00, 2),
  ('750e8400-e29b-41d4-a716-446655440016', '650e8400-e29b-41d4-a716-446655440003', 'Iced Tea', 'Freshly brewed iced tea', 4.00, 3),
  ('750e8400-e29b-41d4-a716-446655440017', '650e8400-e29b-41d4-a716-446655440003', 'Sparkling Water', 'Premium sparkling water', 4.00, 4);

-- Insert modifiers for Mojito
insert into item_modifiers (menu_item_id, name, description, price_adjustment, modifier_type, display_order) values
  ('750e8400-e29b-41d4-a716-446655440001', 'Extra Mint', 'Double the mint', 0.50, 'addon', 1),
  ('750e8400-e29b-41d4-a716-446655440001', 'Top Shelf', 'Premium aged rum', 2.00, 'upgrade', 2),
  ('750e8400-e29b-41d4-a716-446655440001', 'Make it a Double', 'Double shot', 6.00, 'size', 3),
  ('750e8400-e29b-41d4-a716-446655440001', 'Add Strawberry', 'Fresh strawberries', 1.50, 'addon', 4);

-- Insert modifiers for Old Fashioned
insert into item_modifiers (menu_item_id, name, description, price_adjustment, modifier_type, display_order) values
  ('750e8400-e29b-41d4-a716-446655440002', 'Top Shelf', 'Premium bourbon', 3.00, 'upgrade', 1),
  ('750e8400-e29b-41d4-a716-446655440002', 'Make it a Double', 'Double shot', 7.00, 'size', 2),
  ('750e8400-e29b-41d4-a716-446655440002', 'Add Cherry', 'Luxardo cherry', 1.00, 'addon', 3);

-- Insert modifiers for Margarita
insert into item_modifiers (menu_item_id, name, description, price_adjustment, modifier_type, display_order) values
  ('750e8400-e29b-41d4-a716-446655440003', 'Top Shelf', 'Premium tequila', 2.50, 'upgrade', 1),
  ('750e8400-e29b-41d4-a716-446655440003', 'Make it a Double', 'Double shot', 6.50, 'size', 2),
  ('750e8400-e29b-41d4-a716-446655440003', 'Spicy', 'Add jalapeño', 0.50, 'addon', 3),
  ('750e8400-e29b-41d4-a716-446655440003', 'Strawberry', 'Fresh strawberries', 1.50, 'addon', 4);

-- Insert modifiers for Espresso Martini
insert into item_modifiers (menu_item_id, name, description, price_adjustment, modifier_type, display_order) values
  ('750e8400-e29b-41d4-a716-446655440004', 'Top Shelf', 'Premium vodka', 2.50, 'upgrade', 1),
  ('750e8400-e29b-41d4-a716-446655440004', 'Make it a Double', 'Double shot', 7.50, 'size', 2),
  ('750e8400-e29b-41d4-a716-446655440004', 'Extra Shot Espresso', 'More caffeine', 1.00, 'addon', 3);

-- Insert modifiers for Whiskey Sour
insert into item_modifiers (menu_item_id, name, description, price_adjustment, modifier_type, display_order) values
  ('750e8400-e29b-41d4-a716-446655440005', 'Top Shelf', 'Premium bourbon', 2.50, 'upgrade', 1),
  ('750e8400-e29b-41d4-a716-446655440005', 'Make it a Double', 'Double shot', 6.50, 'size', 2);

-- Insert modifiers for Moscow Mule
insert into item_modifiers (menu_item_id, name, description, price_adjustment, modifier_type, display_order) values
  ('750e8400-e29b-41d4-a716-446655440006', 'Top Shelf', 'Premium vodka', 2.00, 'upgrade', 1),
  ('750e8400-e29b-41d4-a716-446655440006', 'Make it a Double', 'Double shot', 6.00, 'size', 2),
  ('750e8400-e29b-41d4-a716-446655440006', 'Extra Ginger', 'More ginger beer', 0.50, 'addon', 3),
  ('750e8400-e29b-41d4-a716-446655440006', 'Add Cucumber', 'Fresh cucumber', 1.00, 'addon', 4);

-- Insert modifiers for Negroni
insert into item_modifiers (menu_item_id, name, description, price_adjustment, modifier_type, display_order) values
  ('750e8400-e29b-41d4-a716-446655440007', 'Top Shelf', 'Premium gin', 2.50, 'upgrade', 1),
  ('750e8400-e29b-41d4-a716-446655440007', 'Make it a Double', 'Double shot', 7.00, 'size', 2),
  ('750e8400-e29b-41d4-a716-446655440007', 'Extra Campari', 'More bitter', 0.50, 'addon', 3);

-- Insert modifiers for Daiquiri
insert into item_modifiers (menu_item_id, name, description, price_adjustment, modifier_type, display_order) values
  ('750e8400-e29b-41d4-a716-446655440008', 'Top Shelf', 'Premium aged rum', 2.00, 'upgrade', 1),
  ('750e8400-e29b-41d4-a716-446655440008', 'Make it a Double', 'Double shot', 6.00, 'size', 2),
  ('750e8400-e29b-41d4-a716-446655440008', 'Strawberry', 'Fresh strawberries', 1.50, 'addon', 3);

-- Insert modifiers for Virgin Mojito
insert into item_modifiers (menu_item_id, name, description, price_adjustment, modifier_type, display_order) values
  ('750e8400-e29b-41d4-a716-446655440014', 'Extra Mint', 'Double the mint', 0.50, 'addon', 1),
  ('750e8400-e29b-41d4-a716-446655440014', 'Less Sweet', 'Reduced sugar', 0.00, 'preference', 2),
  ('750e8400-e29b-41d4-a716-446655440014', 'Add Strawberry', 'Fresh strawberries', 1.50, 'addon', 3);

-- Insert modifiers for Fresh Lemonade
insert into item_modifiers (menu_item_id, name, description, price_adjustment, modifier_type, display_order) values
  ('750e8400-e29b-41d4-a716-446655440015', 'Less Sweet', 'Reduced sugar', 0.00, 'preference', 1),
  ('750e8400-e29b-41d4-a716-446655440015', 'Extra Sweet', 'More sugar', 0.00, 'preference', 2),
  ('750e8400-e29b-41d4-a716-446655440015', 'Add Strawberry', 'Fresh strawberries', 1.50, 'addon', 3),
  ('750e8400-e29b-41d4-a716-446655440015', 'Add Mint', 'Fresh mint leaves', 0.50, 'addon', 4);

-- Insert modifiers for Iced Tea
insert into item_modifiers (menu_item_id, name, description, price_adjustment, modifier_type, display_order) values
  ('750e8400-e29b-41d4-a716-446655440016', 'Sweet Tea', 'Southern style sweet', 0.00, 'preference', 1),
  ('750e8400-e29b-41d4-a716-446655440016', 'Unsweetened', 'No sugar', 0.00, 'preference', 2),
  ('750e8400-e29b-41d4-a716-446655440016', 'Add Lemon', 'Fresh lemon', 0.50, 'addon', 3),
  ('750e8400-e29b-41d4-a716-446655440016', 'Add Peach', 'Peach flavor', 1.00, 'addon', 4);
