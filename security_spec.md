# Security Specification — St Moritz Soho

## 1. Data Invariants
1. **Events, Drinks, Gallery**: Only verified admins (`isAdmin()`, requiring `email_verified == true` and either the bootstrapped owner email `genti28@gmail.com` or membership in `/admins/{uid}`) may create, update, or delete records. Public visitors may only `get` or `list` records marked `published == true` (or `available == true` for drinks), preventing unpublished drafts from leaking.
2. **Enquiries (PII Isolation)**: Customer enquiries contain PII (`fullName`, `email`, `phone`, `message`). Public guests may `create` new enquiries strictly with `status == 'New'` and server timestamp `createdAt == request.time`, `updatedAt == request.time`. Public `get`, `list`, `update`, and `delete` are strictly denied (`if isAdmin()`).
3. **Venue Settings, Page Overrides & Redirects**: Publicly readable for SSR/SEO rendering; mutations restricted exclusively to `isAdmin()`.
4. **Analytics Events**: Publicly creatable only with bounded non-PII enum values and server timestamp; readable strictly by `isAdmin()`.
5. **Admins**: Only existing verified admins can grant or revoke delegated admin access. Self-escalation is blocked.
6. **Temporal Integrity & Path Hardening**: Every document ID path variable is validated with `isValidId()` (`^[a-zA-Z0-9_-]+$`, `<= 128` chars), and every string/list field is bounded by `.size()`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow Field Injection on Enquiry Create**: Adding `isAdmin: true` or `vip: true` to `/enquiries/{id}` -> Rejected by `data.keys().hasOnly(...)`.
2. **Status Shortcutting on Enquiry Create**: Submitting an enquiry with `status: 'Confirmed'` -> Rejected by `data.status == 'New'`.
3. **PII Blanket Read on Enquiries**: Unauthenticated or non-admin `get` / `list` on `/enquiries` -> Rejected by `isAdmin()`.
4. **Unpublished Event Leak**: Public `list` query on `/events` without filtering `published == true` -> Rejected by `allow list: if resource.data.published == true || isAdmin()`.
5. **Email Spoofing Without Verification**: Authenticated user with `email_verified: false` attempting admin write -> Rejected by `request.auth.token.email_verified == true`.
6. **Self-Assigned Admin Escalation**: Non-admin user writing `/admins/{ownUid}` with `role: 'admin'` -> Rejected by `isAdmin()`.
7. **Timestamp Forgery**: Submitting `createdAt` in the past or future instead of `serverTimestamp()` -> Rejected by `incoming().createdAt == request.time`.
8. **ID Poisoning**: Creating `/events/<150-char-junk>` or `/enquiries/bad$id` -> Rejected by `isValidId()`.
9. **Resource Exhaustion ("Denial of Wallet")**: Submitting a 50KB `message` in `/enquiries` -> Rejected by `data.message.size() <= 2000`.
10. **Redirect Tampering**: Non-admin attempting to insert a malicious redirect to an external URL in `/redirects` -> Rejected by `isAdmin()`.
11. **Unbounded Array Attack on Venue Settings**: Writing >7 entries in `openingHours` -> Rejected by `data.openingHours.size() <= 7`.
12. **Analytics PII Injection**: Writing arbitrary keys (`email`, `ip`) into `/analyticsEvents` -> Rejected by `data.keys().hasOnly(...)`.
