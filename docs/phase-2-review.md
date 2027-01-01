# Phase 2: Local Catalogue and Admin Foundations

## Implemented

- Typed product and variant catalogue model
- Search and availability controls for the storefront
- Empty catalogue state that never shows fake products
- Local owner/admin route and responsive phone-oriented navigation
- Product draft form with TZS/USD and customisation fields
- Clear unavailable-state cards for live overview, inventory and order modules

## Blocked

No Firebase project or credentials were supplied. The following operations
cannot be implemented or tested safely yet:

- Owner authentication and custom claims
- Product/category/collection persistence
- Firebase Storage image uploads
- Variant stock and stock movement history
- Published catalogue reads
- Firestore Security Rules

## Verification

- TypeScript and Vite production build passes.
- Oxlint static checks pass.
- No live product, stock or customer data is stored or displayed.

## Exit condition

The local UI foundations are complete. Live catalogue and inventory operations
remain an explicit Firebase-dependent gate and must not be represented as
working.
