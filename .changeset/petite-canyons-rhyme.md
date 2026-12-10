---
"graphql-tag": patch
---

Fix interpolated documents ending in a comment

When an interpolated document ended in a line comment, everything following it in the template was treated as part of that comment.
Interpolated documents are now inserted with comments and insignificant whitespace stripped, so `loc.source.body` of the resulting document contains a compact version of them.

This requires `graphql` 14.3 or newer.
