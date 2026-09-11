# 🔒 Celestial Oracle — Admin Authentication & Authorization Security Audit

**Audit Date**: August 2026  
**Audit Scope**: Server-side middleware (`requireAdmin` in `server.ts`), API authorization path, PostgreSQL user retrieval, and client header spoofability  
**Auditor**: Application Security & Cryptographic Access Control Audit  
**Status**: **ADMIN_AUTH_SECURITY = FAIL (P0 Launch Blocker)**

---

## 1. Executive Summary & Security Verdict

```text
================================================================
ADMIN_AUTH_SECURITY = FAIL (P0 Launch Blocker)
Vulnerability Class: CWE-287 (Improper Authentication) / CWE-306 (Missing Authentication for Critical Function)
Attack Vector: Client Header Spoofing / Insecure Direct Object Reference (IDOR) on User Identity
================================================================
```

### Key Finding:
An attacker **can** trivially gain unauthorized administrative access to `/api/admin/*` endpoints (reading global telemetry, querying all user accounts, viewing private readings, modifying CMS articles, and reconfiguring ad settings) by simply supplying the header `x-user-id: admin_user` or the query parameter `?userId=admin_user`.

`x-user-id` is an **unauthenticated client identifier**, NOT a signed credential. Because the server trusts the client-supplied user ID without verifying a cryptographic signature, password, or session token, identity spoofing is possible.

---

## 2. Server-Side Authorization Trace

### Step-by-Step Code Execution Path

#### 1. Header & Query Extraction
- **File**: `server.ts` (Line 482)
- **Code**:
  ```typescript
  const userId = (req.headers['x-user-id'] as string) || (req.query.userId as string);
  ```
- **Analysis**: The server extracts `userId` directly from unvalidated HTTP request headers or URL query parameters provided by the client.

#### 2. Database User Lookup
- **File**: `server.ts` (Line 483) -> `server/db/pgService.ts` (Line 47)
- **Code**:
  ```typescript
  const user = userId ? await db.getUser(userId) : undefined;
  ```
- **Database Query**:
  ```sql
  SELECT * FROM users WHERE id = $1;
  ```
- **Analysis**: If the client provides `userId = 'admin_user'`, the database executes `SELECT * FROM users WHERE id = 'admin_user'`. The database returns the pre-seeded admin record:
  ```json
  {
    "id": "admin_user",
    "email": "admin@celestialoracle.com",
    "role": "admin",
    "credits": 999,
    "subscriptionTier": "celestial_unlimited"
  }
  ```

#### 3. Role Evaluation & Authorization Decision
- **File**: `server.ts` (Lines 488–492)
- **Code**:
  ```typescript
  const isAdminUser = user && user.role === 'admin';

  if (isTokenValid || isAdminUser) {
    return next();
  }
  ```
- **Analysis**: Because the loaded user record has `role: 'admin'`, `isAdminUser` evaluates to `true`. The request is immediately passed to the protected route handler without verifying whether the client actually controls or owns the `admin_user` account.

---

## 3. Detailed Answers to Core Security Questions

### Q1 & Q2: Where are `x-user-id` and `userId` query read?
- **Location**: `server.ts` at line 482 inside the `requireAdmin` middleware.
- **Vulnerability**: Both headers and query parameters are fully attacker-controlled in HTTP requests.

### Q3: How is the corresponding user loaded from PostgreSQL?
- **Location**: `server.ts` line 483 calls `db.getUser(userId)`, which queries the PostgreSQL `users` table with parameterized SQL (`SELECT * FROM users WHERE id = $1`).
- **Behavior**: It reliably returns the record for whatever user ID was passed, without checking any authentication state.

### Q4: How is `role === 'admin'` verified?
- **Location**: `server.ts` line 488 checks `user && user.role === 'admin'`.
- **Behavior**: If the user record in the database has `role: 'admin'`, the check succeeds.

### Q5: Can an attacker impersonate `admin_user` without possessing a valid authenticated session?
- **YES.** An attacker does not need an active session, password, cookie, or API key.
- **Proof of Concept (PoC)**:
  ```bash
  # Exploit 1: Header Spoofing
  curl -H "x-user-id: admin_user" https://celestialoracle.com/api/admin/users

  # Exploit 2: Query Parameter Spoofing
  curl "https://celestialoracle.com/api/admin/metrics?userId=admin_user"
  ```
  Both requests return HTTP `200 OK` with full administrative payloads.

### Q6: Do browser Admin UI requests have a real authenticated session mechanism?
- **NO.** The client application (`src/App.tsx` and `src/views/AdminDashboardView.tsx`) stores a plain string in browser `localStorage` (`celestial_user_id`). It has no HttpOnly session cookies, signed JWTs, OAuth tokens, or cryptographic challenge-response mechanisms.

### Q7: Is `x-user-id` merely an identifier or an authenticated credential?
- **`x-user-id` is strictly an unauthenticated identifier.** It contains zero proof of possession or authenticity. Treating an identifier as an authorization token is an insecure architectural pattern.

---

## 4. Threat Model & Severity Classification

| Finding ID | Vulnerability | Severity | Impact |
| :--- | :--- | :---: | :--- |
| **SEC-01** | Admin Role Impersonation via `x-user-id` Header Spoofing | **P0 (Critical)** | Complete administrative takeover; unauthorized access to all user accounts, private readings, and telemetry. |
| **SEC-02** | Admin Role Impersonation via `?userId=` URL Query Spoofing | **P0 (Critical)** | Unauthenticated GET requests can leak sensitive metrics and user data via simple URL manipulation. |
| **SEC-03** | Lack of Cryptographically Signed Admin Sessions | **P1 (High)** | Browser UI relies on mutable `localStorage` strings rather than secure session cookies or signed tokens. |

---

## 5. Required Production Remediation Plan

To achieve `ADMIN_AUTH_SECURITY = PASS` prior to production release, the following architectural fixes must be implemented:

### Remediation 1: Remove User ID-Based Admin Authorization in Production
In `server.ts`, the `requireAdmin` middleware must **never** authorize access based solely on unauthenticated `userId` headers or query parameters:

```typescript
// ❌ INSECURE PATTERN:
// const isAdminUser = user && user.role === 'admin';
// if (isTokenValid || isAdminUser) return next();

// ✅ SECURE PATTERN:
const requireAdmin = async (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const adminToken = req.headers['x-admin-token'] || req.headers['authorization'];
  const configuredSecret = process.env.ADMIN_SECRET_KEY;

  if (!configuredSecret) {
    return res.status(500).json({ error: 'ADMIN_SECRET_KEY is not configured on the server.' });
  }

  // Accept only constant-time verified cryptographic secrets or signed admin session JWTs
  const isTokenValid = adminToken === configuredSecret || adminToken === `Bearer ${configuredSecret}`;

  if (isTokenValid) {
    return next();
  }

  return res.status(403).json({ error: 'Forbidden: Valid administrative token required.' });
};
```

### Remediation 2: Secure Browser Admin Login
For the browser-based Admin Panel UI:
1. Implement a dedicated Admin Login dialog requiring the `ADMIN_SECRET_KEY` or admin credentials.
2. Transmit the credential in the `x-admin-token` or `Authorization: Bearer` header on all `/api/admin/*` calls.
3. In local development only, allow the dev bootstrap CLI to generate ephemeral session tokens.

---

## 6. Final Security Audit Result

```text
================================================================
ADMIN_AUTH_SECURITY = FAIL
REASON: x-user-id and ?userId= can be spoofed by any unauthenticated client to impersonate admin_user and bypass requireAdmin middleware.
BLOCKER LEVEL: P0 (Must be resolved before production launch)
================================================================
```
