# Security

This document records the threat model of each feature and the trade-offs that were accepted.

## Admin authentication

| Threat                              | Mitigation                                                                                                                                                              |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Password guessing                   | Argon2id hashing; 5 failures per IP and username and 30 per IP within 15 minutes, answered with `429` and `Retry-After`.                                                |
| User enumeration                    | Unknown users and wrong passwords return the same `401` body, and an unknown user still runs a full Argon2 verification against a dummy hash.                           |
| NoSQL injection in the login form   | Input is validated with Zod (strings only) and Mongoose `sanitizeFilter` turns user-supplied operators into literal comparisons.                                        |
| Session theft through XSS           | The session cookie is `HttpOnly`; the token never reaches JavaScript.                                                                                                   |
| Database leak exposing sessions     | Only the SHA-256 hash of each session token is stored.                                                                                                                  |
| CSRF                                | `SameSite=Strict` cookie, per-session token in `X-CSRF-Token` for every state-changing admin request, and rejection of cross-site `Origin` and `Sec-Fetch-Site`.        |
| Session fixation and stale sessions | A new token is issued on every login and the previous session is deleted; sessions expire after 2 hours idle or 12 hours in total; password resets revoke all sessions. |
| Cached authenticated responses      | Auth endpoints send `Cache-Control: no-store`.                                                                                                                          |

### Known limitations

- Rate limiting is keyed by IP. A distributed attack can still try about 30 passwords per IP every 15 minutes; the 15-character minimum and Argon2id keep that impractical.
- There is a single admin and no second factor yet.
- `TRUST_PROXY` must match the number of proxies in front of the API; a wrong value lets clients spoof their IP through `X-Forwarded-For`.

## Admin panel

- The route guard in the browser only decides what to render; every admin endpoint is protected by the API session and CSRF checks.
- The panel code is a separate lazy-loaded chunk, so public visitors never download it.
- `/admin` pages set `noindex, nofollow`. Unknown `/admin/*` paths redirect to the login page when there is no session, so the panel does not reveal which routes exist.
- The client sends the CSRF token on every state-changing request and returns to the login page when the API answers `401`.
