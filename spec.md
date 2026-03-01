# Specification

## Summary
**Goal:** Build a school stationery e-commerce shop ("Scholar Shop") with a product catalog, shopping cart, and order placement flow, using a school-themed visual design.

**Planned changes:**
- Backend Motoko actor with 20+ seeded school stationery products across 6 categories (Notebooks & Diaries, Pens & Pencils, Geometry & Math Sets, School Bags, Art Supplies, Erasers & Sharpeners), exposing queries to list all products, filter by category, and get a product by ID
- Backend cart management: add, remove, update quantity, get cart with line totals, and clear cart (session-based per principal)
- Backend order placement: convert cart to a saved order record with timestamp, items snapshot, and total; expose getOrders() query
- Home page with responsive product grid, category filter tabs, real-time name search, and product cards (image, name, category badge, price, Add to Cart button)
- Shopping cart page with quantity controls (increment/decrement/remove), line totals, grand total, and Proceed to Checkout button
- Checkout page showing order review and Place Order button; order confirmation screen with order ID, timestamp, and Continue Shopping button
- School-themed UI: cream/off-white background, forest green primary, golden yellow accent, rounded cards, consistent header with shop name, cart icon with item count, and navigation links; fully responsive
- Category banner images served from `/assets/generated/` displayed on the product listing page

**User-visible outcome:** Users can browse school stationery products, filter and search by category or name, add items to a cart, adjust quantities, and place an order with a confirmation screen — all within a cheerful school-themed storefront.
