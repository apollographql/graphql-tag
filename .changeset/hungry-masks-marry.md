---
"graphql-tag": minor
---

Improve whitespace normalization & deduplication

More thorough rules around whitespace normalization now mean that more queries which would result in a deep-equal AST like `{field}` and `{ field }` are treated as identical, returning the same cached DocumentNode instance.

As a tradeoff, computational costs for normalization have increased, but are still below the cost of `parse`.