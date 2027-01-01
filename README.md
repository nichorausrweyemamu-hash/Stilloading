# STILL LOADING.

**NOT FINISHED. NOT FORGOTTEN.**

This repository contains the implementation of the STILL LOADING. customer
website and private owner/admin system. The implementation follows the
authoritative master requirements baseline and is being developed in
controlled phases.

## Boundaries

- The customer product is a responsive website only.
- The Android package, if approved, contains the private admin experience only.
- Firebase is not configured or deployed yet.
- No production catalogue, customer data, payment details or delivery details
  are included in this repository.
- Production deployment and paid services require separate owner approval.

## Technology baseline

- React + TypeScript + Vite
- Firebase Authentication
- Cloud Firestore
- Firebase Storage
- Cloud Functions for privileged business operations
- Firebase Hosting
- Firebase Emulator Suite for local development

## Local setup

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Supply only public Firebase web configuration values for the selected
   development project.
5. Run `npm run dev`.

Never place service-account credentials, signing keys or payment credentials in
frontend environment files or source control.

## Commands

- `npm run dev` - start the Vite development server
- `npm run build` - type-check and create a production build
- `npm run lint` - run static lint checks
- `npm run preview` - preview a production build locally

## Implementation status

Phase 0 (discovery and technical blueprint) is complete and approved.
Phase 1 (brand shell and storefront foundation) is complete and committed.
Phase 2 (local catalogue and admin UI foundations) is complete; live Firebase
catalogue operations remain blocked until a project and credentials are provided.
