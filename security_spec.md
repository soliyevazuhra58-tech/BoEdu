# BoEdu Firestore Security Specification

## 1. Data Invariants
1. **Identity & Privilege Isolation**: Users cannot assign themselves the `admin` role during profile creation or modify `role` during updates. Only verified email `soliyevazuhra58@gmail.com` or UIDs in `/admins/{uid}` have administrator privileges.
2. **PII Protection**: `/users/{uid}` contains `email` and is readable strictly by the owner (`uid == request.auth.uid`) or an admin. Public rankings live in `/leaderboard/{uid}` without email addresses.
3. **No Self-Spoofed Ownership**: Every private write (`enrollments`, `user_notes`, `bookmarks`, `test_attempts`, `mistakes`, `submissions`, `certificates`) enforces `incoming().userId == request.auth.uid` on create and immutability of `userId` on update.
4. **Content Governance**: Courses, assignments, and custom test bank questions are writable only by administrators. No teacher role or payment collection exists.
5. **Certificate Integrity**: Certificates can be publicly fetched by exact ID (`get`) for QR verification, while listing is restricted to the owning student or admin. Certificates are immutable once issued (except by admins).
6. **Strict Schema & Size Bounds**: Every string field enforces `.size()` limits; arrays enforce `.size() <= MAX`; IDs match `^[a-zA-Z0-9_\-]+$`; `keys().hasAll(...) && keys().hasOnly(...)` blocks shadow fields on create; `affectedKeys().hasOnly(...)` restricts update mutations.
7. **Server Timestamps**: `createdAt` and `updatedAt` use `request.time`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Fail with PERMISSION_DENIED)
1. **Self-Admin Escalation**: `POST /users/{uid}` with `{ role: "admin" }`.
2. **Role Mutation**: `PATCH /users/{uid}` changing `role` from `"student"` to `"admin"`.
3. **PII Read Leak**: User B reads `GET /users/{userA}`.
4. **Shadow Field Injection**: `POST /user_notes/{id}` with extra field `isVerified: true`.
5. **Cross-User Enrollment Spoof**: User B creates `/enrollments/{id}` with `userId: userA`.
6. **Unauthorized Course Creation**: Student creates `/courses/{courseId}`.
7. **Unauthorized Question Injection**: Student creates `/test_questions/{qId}`.
8. **ID Poisoning**: Creating `/user_notes/{1500-char-junk-id}`.
9. **Value Poisoning**: Updating `/user_notes/{id}` with `content` > 5000 characters.
10. **Certificate Tampering**: Student updates `/certificates/{certId}` to change `title`.
11. **Unscoped List Leak**: Student calls `list` on `/test_attempts` without `userId == request.auth.uid`.
12. **Admin Email Spoof**: Request with `token.email == "soliyevazuhra58@gmail.com"` and `token.email_verified == false`.
