# Phase 0: Discovery and Technical Blueprint

## Repository audit

- The GitHub repository is public and empty.
- No application source, Firebase configuration or deployment configuration
  existed before this phase.
- A React 19 + TypeScript + Vite baseline has been scaffolded.
- The Firebase CLI is not embedded as an application dependency.
- No Firebase project is configured in the repository or available to this
  session.
- No paid service or recurring integration has been enabled.

## Implementation architecture

The store and admin dashboard will share one React application and one Firebase
backend. Public storefront routes remain separate from owner-only admin routes.
Client code performs no privileged stock, pricing or order decisions.

### Frontend

- Feature-oriented React modules under `src/features`
- Shared UI primitives under `src/components`
- Firebase SDK used only for public configuration and authenticated SDK calls
- Critical writes performed through callable Cloud Functions or guarded HTTP
  endpoints
- Guest cart stored locally until checkout
- Authenticated customer cart stored in Firestore
- Bilingual content support through explicit English and Swahili content fields

### Backend

- Cloud Firestore stores products, inventory, orders, payments, custom requests,
  delivery records, reviews, notifications and audit logs
- Firebase Storage stores private artwork and other restricted files
- Cloud Functions enforce role checks, validation, pricing, discounts, stock
  transactions, review eligibility and state transitions
- Firestore Security Rules provide deny-by-default access in addition to
  server-side enforcement
- Firebase Emulator Suite is used for local implementation and tests

## Initial route groups

Public routes:

- `/`
- `/shop`
- `/category/:slug`
- `/collection/:slug`
- `/product/:slug`
- `/cart`
- `/checkout`
- `/order/:reference`
- `/track`
- `/about`
- `/size-guide`
- `/faq`
- `/policies/*`

Private routes:

- `/admin`
- `/admin/products`
- `/admin/inventory`
- `/admin/orders`
- `/admin/payments`
- `/admin/custom-requests`
- `/admin/delivery`
- `/admin/reviews`
- `/admin/content`
- `/admin/reports`
- `/admin/settings`

## Security model

- Admin access is controlled by Firebase custom claims and server-side checks.
- Firestore rules use the caller identity and role claims.
- Guest order tracking requires both order number and the normalized customer
  phone number.
- Customer records, delivery details and artwork are not public.
- Uploaded files use server-generated Storage paths and type/size validation.
- Destructive operations prefer archive or controlled reversal.
- Audit logs record sensitive actor and state-change metadata.

## Critical workflow invariants

- Order submission does not reserve or deduct stock.
- Server code validates product, variant, quantity, currency and totals.
- A cart containing both TZS and USD products is rejected and the customer is
  asked to place separate orders.
- Standard pieces in quantities of two or more receive 20% off those qualifying
  pieces. Custom items do not qualify.
- Stock confirmation and deduction occur atomically.
- Concurrent confirmations cannot oversell a variant.
- Status and payment state are independent.
- Custom production is gated by owner approval, customer quote acceptance and
  verified full payment.

## Phase 0 decisions still required

1. Which existing Firebase account/project, if any, owns the environment.
2. Whether development and production should use separate Firebase projects.
3. Public Firebase web configuration values for the development environment.
4. Confirmation of the mixed-currency cart rule.
5. Payment evidence feature confirmation.
6. Artwork retention period.
7. Final approval of the domain and Firebase billing assumptions.

No live payment destination, Firebase project, custom domain or paid integration
will be configured before the owner supplies or approves the relevant details.

## Recommended approval gate

Approve this architecture before proceeding to:

- Phase 1 brand shell and storefront foundation
- any Firebase project creation or billing plan change
- any live domain or Hosting configuration
