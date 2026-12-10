---
"graphql-tag": patch
---

Prevent cache collisions around whitespace normalization

Previously, cache keys could collide for GraphQL sources that differed only in whitespace or commas in runtime-relevant places like strings.

This could result in operations with different whitespace in strings being treated as identical, so the same DocumentNode instance could be returned for distinct queries.

This requires `graphql` 14.3 or newer.
