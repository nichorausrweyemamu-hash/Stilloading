# Phase 0 Data Model

The exact collection names may change during implementation, but the following
entities and relationships are required.

| Entity | Key fields |
| --- | --- |
| users | UID, role claims, profile, account status, timestamps |
| products | English/Swahili names and descriptions, SKU, currency, price, status, customisation flag |
| productVariants | Product ID, size, colour, SKU, stock, active/sold-out state, alert thresholds |
| categories | Slug, translated name, display order, visibility |
| collections | Slug, translated name, product references, display order, visibility |
| carts | Owner UID or local guest key, currency, line snapshots |
| orders | Unique reference, customer/delivery snapshots, line snapshots, totals, status and timestamps |
| orderItems | Product/variant snapshot, quantity, price/currency, custom design reference |
| customRequests | Customer, garment designs, private file references, quote and decision states |
| payments | Order reference, amount/currency, evidence, verification state and audit actor |
| deliveries | Order reference, method, courier, tracking, estimate, status and proof |
| reviews | Customer UID, product ID, qualifying completed order ID, rating, moderation state |
| notifications | Admin UID, event type, safe summary, target reference, read timestamp |
| stockMovements | Variant, quantity delta, reason, order/return reference, actor and timestamp |
| newsletterSubscribers | Contact, consent, timestamp and unsubscribe state |
| siteSettings | Social links and safe editable configuration only |
| auditLogs | Admin actor, target, before/after summary and timestamp |

## Integrity rules

- Server timestamps and stable IDs are used for records.
- Order pricing and product details are immutable submission snapshots.
- Inventory is represented independently per product variant.
- State transitions are explicit and validated by trusted server code.
- Stock deduction and confirmation use transactions.
- Order submission and confirmation use idempotency keys.
- Large or frequently changing data uses subcollections instead of unbounded
  arrays.
- Composite indexes are documented as query patterns are implemented.
