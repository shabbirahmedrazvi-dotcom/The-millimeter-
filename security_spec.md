# Security Specification — Razvi Interior × the Millimeter

## 1. Data Invariants
1. Inquiries (`/inquiries/{inquiryId}`) contain customer PII (`clientName`, `phone`, `email`) and may ONLY be read (`get`/`list`) by a verified studio admin (`shabbirahmedrazvi@gmail.com` with `email_verified == true` or `/admins/{uid}`) or the verified creator matching `ownerUid == request.auth.uid`.
2. Inquiry creation enforces strict field whitelisting (`keys().hasAll` + `keys().hasOnly`), initial `status == 'new'`, `createdAt == request.time`, and bounded sizes (floor plan thumbnails capped under 220 KB to respect Firestore 1 MB limits).
3. Inquiry updates (`status`, `studioNotes`, `updatedAt`) are restricted strictly to studio admins (`isAdmin()`) with `updatedAt == request.time` and immutable `createdAt`, `refCode`, `ownerUid`. Terminal status `'closed'` locks non-admin updates and prevents arbitrary field tampering.
4. Shared 2D Layouts (`/shared_layouts/{layoutId}`) contain no PII (`roomWidthMm`, `roomDepthMm`, bounded `modules.size() <= 40`) and may be read by exact document ID (`allow get`), while collection `list` queries are restricted to `isAdmin()` or `resource.data.ownerUid == request.auth.uid`.

## 2. Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. Unauthenticated `list` on `/inquiries` -> DENIED (PII isolation).
2. Non-admin authenticated `list` querying another user's `/inquiries` (`where('ownerUid', '!=', uid)`) -> DENIED (`resource.data.ownerUid == request.auth.uid` enforced).
3. Unverified email claiming admin email (`email: 'shabbirahmedrazvi@gmail.com', email_verified: false`) -> DENIED (`email_verified == true` enforced).
4. Shadow update injecting `isAdmin: true` or `extraField: 1` on `/inquiries` create -> DENIED (`hasOnly` enforced).
5. Creating an inquiry directly with `status: 'quoted'` or `status: 'closed'` -> DENIED (`status == 'new'` required on create).
6. Creating an inquiry with forged past `createdAt` timestamp -> DENIED (`createdAt == request.time` enforced).
7. Non-admin attempting to update inquiry `status` or `studioNotes` -> DENIED (`isAdmin()` required).
8. Admin or user inserting > 1.5 KB junk document ID -> DENIED (`isValidId` <= 128 chars regex guard).
9. Creating a `/shared_layouts` doc with `modules` array containing 100 items -> DENIED (`modules.size() <= 40`).
10. Modifying `ownerUid` or `createdAt` during an inquiry update -> DENIED (immutability enforced).
11. Non-admin attempting to write into `/admins/{uid}` to escalate privilege -> DENIED (`allow write: if false`).
12. Unauthenticated `list` scraping `/shared_layouts` -> DENIED (`list` requires `isAdmin()` or owner match).
