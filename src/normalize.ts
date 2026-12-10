import * as graphql from "graphql";

// Build a cache key for a GraphQL source without parsing it.
// graphql 14.3+ strips ignored characters with its own lexer, and the result parses
// to the same document, so distinct documents never share a key.
// Older versions fall back to collapsing whitespace and commas, which also changes
// strings and comments and can therefore merge distinct documents.
export const normalize: (source: string) => string =
  typeof graphql.stripIgnoredCharacters === "function"
    ? graphql.stripIgnoredCharacters
    : collapseWhitespace;

export function collapseWhitespace(source: string) {
  return source.replace(/[\s,]+/g, " ").trim();
}
