---
"graphql-tag": patch
---

Fix rare cache collisions involving comments

Under certain circumstances, comments could cause distinct queries or fragments to share a cache key, so the same DocumentNode instance could be returned for both.

This requires `graphql` 14.3 or newer.
