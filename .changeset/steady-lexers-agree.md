---
"graphql-tag": minor
---

Use `stripIgnoredCharacters` from `graphql` for cache keys

Cache keys are now built with `stripIgnoredCharacters`, so two sources share a cache key only if they parse to the same document.
Invalid documents still throw the same syntax errors as before.

This requires `graphql` 14.3 or newer. With older versions, cache keys are built as in previous releases, and the cache key fixes and improvements in this release do not apply.
