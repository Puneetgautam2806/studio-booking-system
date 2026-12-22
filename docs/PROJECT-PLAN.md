# Golaka Productions — implementation plan

## Scope mapped from the approved quotation
- Customer-facing single-page website: studio information, pricing, facilities, gallery, contact and interactive booking.
- Booking: date selection, live available slots, prevent double-booking, customer details, summary and confirmation.
- Payment: configurable advance, provider-side verification, transaction status, outstanding balance tracking.
- Notifications: WhatsApp Business API and email after verified payment.
- Admin: dashboard metrics, booking search/filter, view customer/payment data, create/cancel/reschedule bookings, manage slots and mark studio balance received.
- Testing and deployment.

## Chosen implementation defaults
- PostgreSQL selected from the quotation's PostgreSQL/MySQL alternatives.
- Monorepo: `apps/web` (Next.js/React) and `apps/api` (Node.js/Express).
- Amounts stored as integer paise to avoid floating-point currency errors.
- Slot duration and studio opening hours should be configurable; initial business display is 10:00–20:00 IST and ₹799/hour from the supplied page.
- Booking status is not changed to CONFIRMED until a verified payment webhook/callback succeeds.

## Provider decisions required before production
1. Payment gateway: Razorpay, Cashfree, or another provider (quotation leaves this open).
2. WhatsApp Business API provider/account and approved message template.
3. Email SMTP/API provider and sender domain.
4. Production hosting and PostgreSQL hosting.
5. Admin owner email and initial credentials, to be provisioned securely (never committed to source control).

## Important integrity requirement
The current API route is a scaffold, not production-safe payment or concurrency logic. Before launch, slot reservation must use a database transaction with a temporary lock/expiry and a unique constraint-safe conflict path; payment webhook signatures must be verified; admin authentication/authorization, audit logs, rate limits and validation must be implemented; notification delivery must be retried safely.

## Delivery stages
1. Project foundation and design system.
2. Full responsive React conversion of the supplied HTML sections and booking UI.
3. Database, availability, temporary slot locking and booking lifecycle.
4. Payment gateway + verified webhook + balance tracking.
5. Admin authentication and booking management.
6. WhatsApp/email notifications, QA and deployment.

The quotation estimates 14 calendar days, conditional on timely content, credentials and feedback. Third-party subscriptions, hosting, gateway fees and messaging/email charges are client-borne.
