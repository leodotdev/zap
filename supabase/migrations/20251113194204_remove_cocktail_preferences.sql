-- Remove preference modifiers from cocktail items
delete from item_modifiers
where modifier_type = 'preference'
and menu_item_id in (
  select mi.id
  from menu_items mi
  join menu_categories mc on mi.category_id = mc.id
  where mc.name = 'Cocktails'
);
