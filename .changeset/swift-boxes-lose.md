---
"graphql-tag": minor
---

Drop comments from deduplication cache keys

Line comments are no longer part of the cache key, so queries that differ only in comments now return the same DocumentNode instance.
This means that both fewer parsed DocumentNodes are held in memory and the cache keys themselves take less memory.

Comments are still preserved in `document.loc.source.body`, so the original query text including comments remains accessible, but it is the text from the first call that created the cached document.