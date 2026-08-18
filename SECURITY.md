# Security

## Reporting

Please use GitHub's private vulnerability reporting feature when available. Do not open a public
issue containing credentials, private prompts, customer information, or exploit details.

## Data boundary

- The browser never receives the OpenAI API key.
- The server route accepts JSON only, rejects oversized requests, and bounds every user field.
- Error responses do not expose provider response bodies or stack traces.
- The repository contains placeholders only. No working key is committed.
- Message briefs are sent to the OpenAI API project configured by the operator. Users must not enter
  secrets, regulated data, or private client information.

DMForge is a portfolio project, not a multi-tenant production service. A public deployment should
add authenticated access, durable rate limiting, abuse monitoring, an explicit retention policy,
and deployment-level security headers.
