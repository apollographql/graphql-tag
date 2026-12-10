# Change log

## 2.13.0

### Minor Changes

- [`2478d7d`](https://github.com/apollographql/graphql-tag/commit/2478d7db2d218c223bb1789f967b0ad229b516f0) Thanks [@phryneas](https://github.com/phryneas)! - Improve whitespace normalization & deduplication

  More thorough rules around whitespace normalization now mean that more queries which would result in a deep-equal AST like `{field}` and `{ field }` are treated as identical, returning the same cached DocumentNode instance.

  As a tradeoff, computational costs for normalization have increased, but are still below the cost of `parse`.

- [`2478d7d`](https://github.com/apollographql/graphql-tag/commit/2478d7db2d218c223bb1789f967b0ad229b516f0) Thanks [@phryneas](https://github.com/phryneas)! - Improve normalization of fragment cache keys

  Normalization improvements from this release are also applied to fragment cache keys, reducing the likelihood of "duplicate fragment" warnings for identical fragments that are just formatted differently.

- [#828](https://github.com/apollographql/graphql-tag/pull/828) [`4dc3473`](https://github.com/apollographql/graphql-tag/commit/4dc3473d1ae3e05a3f75d5d3f84486bc6546626d) Thanks [@phryneas](https://github.com/phryneas)! - Change LOC stripping from `delete` to object copy for perf improvements.

- [`2478d7d`](https://github.com/apollographql/graphql-tag/commit/2478d7db2d218c223bb1789f967b0ad229b516f0) Thanks [@phryneas](https://github.com/phryneas)! - Use `stripIgnoredCharacters` from `graphql` for cache keys

  Cache keys are now built with `stripIgnoredCharacters`, so two sources share a cache key only if they parse to the same document.
  Invalid documents still throw the same syntax errors as before.

  This requires `graphql` 14.3 or newer. With older versions, cache keys are built as in previous releases, and the cache key fixes and improvements in this release do not apply.

- [`2478d7d`](https://github.com/apollographql/graphql-tag/commit/2478d7db2d218c223bb1789f967b0ad229b516f0) Thanks [@phryneas](https://github.com/phryneas)! - Drop comments from deduplication cache keys

  Line comments are no longer part of the cache key, so queries that differ only in comments now return the same DocumentNode instance.
  This means that both fewer parsed DocumentNodes are held in memory and the cache keys themselves take less memory.

  Comments are still preserved in `document.loc.source.body`, so the original query text including comments remains accessible, but it is the text from the first call that created the cached document.

### Patch Changes

- [`2478d7d`](https://github.com/apollographql/graphql-tag/commit/2478d7db2d218c223bb1789f967b0ad229b516f0) Thanks [@phryneas](https://github.com/phryneas)! - Prevent cache collisions around whitespace normalization

  Previously, cache keys could collide for GraphQL sources that differed only in whitespace or commas in runtime-relevant places like strings.

  This could result in operations with different whitespace in strings being treated as identical, so the same DocumentNode instance could be returned for distinct queries.

  This requires `graphql` 14.3 or newer.

- [`2478d7d`](https://github.com/apollographql/graphql-tag/commit/2478d7db2d218c223bb1789f967b0ad229b516f0) Thanks [@phryneas](https://github.com/phryneas)! - Fix interpolated documents ending in a comment

  When an interpolated document ended in a line comment, everything following it in the template was treated as part of that comment.
  Interpolated documents are now inserted with comments and insignificant whitespace stripped, so `loc.source.body` of the resulting document contains a compact version of them.

  This requires `graphql` 14.3 or newer.

- [`2478d7d`](https://github.com/apollographql/graphql-tag/commit/2478d7db2d218c223bb1789f967b0ad229b516f0) Thanks [@phryneas](https://github.com/phryneas)! - Fix rare cache collisions involving comments

  Under certain circumstances, comments could cause distinct queries or fragments to share a cache key, so the same DocumentNode instance could be returned for both.

  This requires `graphql` 14.3 or newer.

## 2.12.7

### Patch Changes

- [#823](https://github.com/apollographql/graphql-tag/pull/823) [`bc285e5`](https://github.com/apollographql/graphql-tag/commit/bc285e5fc7d8f46fb3e567dadde8ed396e8fda7e) Thanks [@phryneas](https://github.com/phryneas)! - add support for `graphql` 17

- [#458](https://github.com/apollographql/graphql-tag/pull/458) [`fd82f1c`](https://github.com/apollographql/graphql-tag/commit/fd82f1c176a4a13e7fed82708b19ef8e25bc578d) Thanks [@kidroca](https://github.com/kidroca)! - loader: allow a space between `#` and `import` word in gql files.

## v2.12.6

- Update peer dependencies to allow `graphql` ^16.0.0. <br/>
  [@brainkim](https://github.com/brainkim) in [#530](https://github.com/apollographql/graphql-tag/pull/530)

## v2.12.5

- Also publish `src/` directory to npm, enabling source maps. <br/>
  [@maclockard](https://github.com/maclockard) in [#403](https://github.com/apollographql/graphql-tag/pull/403)

## v2.12.4 (2021-04-29)

- Allow fragments to be imported by name when using the webpack loader. <br/>
  [@dobesv](https://github.com/dobesv) in [#257](https://github.com/apollographql/graphql-tag/pull/257)

## v2.12.3

- Update `tslib` dependency to version 2.1.0. <br/>
  [@benjamn](http://github.com/benjamn) in [#381](https://github.com/apollographql/graphql-tag/pull/381)

## v2.12.2

- Avoid using `Object.assign` to attach extra properties to `gql`. <br/>
  [@benjamn](http://github.com/benjamn) in [#380](https://github.com/apollographql/graphql-tag/pull/380)

## v2.12.1

- To accommodate older versions of TypeScript, usage of the `import type ...` syntax (introduced by [#325](https://github.com/apollographql/graphql-tag/pull/325)) has been removed, fixing issue [#345](https://github.com/apollographql/graphql-tag/issues/345). <br/>
  [@benjamn](http://github.com/benjamn) in [#352](https://github.com/apollographql/graphql-tag/pull/352)

## v2.12.0

- The `graphql-tag` repository has been converted to TypeScript, adding type safety and enabling both ECMAScript and CommonJS module exports. While these changes are intended to be as backwards-compatible as possible, we decided to bump the minor version to reflect the significant refactoring. <br/>
  [@PowerKiKi](http://github.com/PowerKiKi) and [@benjamn](http://github.com/benjamn) in [#325](https://github.com/apollographql/graphql-tag/pull/325)

## v2.11.0 (2020-07-28)

- `package.json` `sideEffects` changes to clearly identify that `graphql-tag` doesn't have side effects. <br/>
  [@hwillson](http://github.com/hwillson) in [#313](https://github.com/apollographql/graphql-tag/pull/313)

## v2.10.4 (2020-07-08)

- Bump dev/peer deps to accommodate `graphql` 15. <br/>
  [@adriencohen](https://github.com/adriencohen) in [#299](https://github.com/apollographql/graphql-tag/pull/299)

## v2.10.3 (2020-02-05)

- Further adjustments to the TS `index.d.ts` declaration file. <br/>
  [@Guillaumez](https://github.com/Guillaumez) in [#289](https://github.com/apollographql/graphql-tag/pull/289)

## v2.10.2 (2020-02-04)

- Update/fix the existing TS `index.d.ts` declaration file. <br/>
  [@hwillson](https://github.com/hwillson) in [#285](https://github.com/apollographql/graphql-tag/pull/285)

## v2.10.1

- Fix failures in IE11 by avoiding unsupported (by IE11) constructor arguments to `Set` by [rocwang](https://github.com/rocwang) in [#190](https://github.com/apollographql/graphql-tag/pull/190)

## v2.10.0

- Add support for `graphql@14` by [timsuchanek](https://github.com/timsuchanek) in [#210](https://github.com/apollographql/graphql-tag/pull/210), [#211](https://github.com/apollographql/graphql-tag/pull/211)

## v2.9.1

- Fix IE11 support by using a regular for-loop by [vitorbal](https://github.com/vitorbal) in [#176](https://github.com/apollographql/graphql-tag/pull/176)

## v2.9.0

- Remove duplicate exports in named exports by [wacii](https://github.com/wacii) in [#170](https://github.com/apollographql/graphql-tag/pull/170)
- Add `experimentalFragmentVariables` compatibility by [lucasconstantino](https://github.com/lucasconstantino) in [#167](https://github.com/apollographql/graphql-tag/pull/167/)

## v2.8.0

- Update `graphql` to ^0.13, support testing all compatible versions [jnwng](https://github.com/jnwng) in
  [PR #156](https://github.com/apollographql/graphql-tag/pull/156)
- Export single queries as both default and named [stonexer](https://github.com/stonexer) in
  [PR #154](https://github.com/apollographql/graphql-tag/pull/154)

## v2.7.{0,1,2,3}

- Merge and then revert [PR #141](https://github.com/apollographql/graphql-tag/pull/141) due to errors being thrown

## v2.6.1

- Accept `graphql@^0.12.0` as peerDependency [jnwng](https://github.com/jnwng)
  addressing [#134](https://github.com/apollographql/graphql-tag/issues/134)

## v2.6.0

- Support multiple query definitions when using Webpack loader [jfaust](https://github.com/jfaust) in
  [PR #122](https://github.com/apollographql/graphql-tag/pull/122)

## v2.5.0

- Update graphql to ^0.11.0, add graphql@^0.11.0 to peerDependencies [pleunv](https://github.com/pleunv) in
  [PR #124](https://github.com/apollographql/graphql-tag/pull/124)

## v2.4.{1,2}

- Temporarily reverting [PR #99](https://github.com/apollographql/graphql-tag/pull/99) to investigate issues with
  bundling

## v2.4.0

- Add support for descriptors [jamiter](https://github.com/jamiter) in
  [PR #99](https://github.com/apollographql/graphql-tag/pull/99)

## v2.3.0

- Add flow support [michalkvasnicak](https://github.com/michalkvasnicak) in
  [PR #98](https://github.com/apollographql/graphql-tag/pull/98)

## v2.2.2

- Make parsing line endings kind agnostic [vlasenko](https://github.com/vlasenko) in
  [PR #95](https://github.com/apollographql/graphql-tag/pull/95)

## v2.2.1

- Fix #61: split('/n') does not work on Windows [dnalborczyk](https://github.com/dnalborczyk) in
  [PR #89](https://github.com/apollographql/graphql-tag/pull/89)

## v2.2.0

- Bumping `graphql` peer dependency to ^0.10.0 [dotansimha](https://github.com/dotansimha) in
  [PR #85](https://github.com/apollographql/graphql-tag/pull/85)

## v2.1.0

- Add support for calling `gql` as a function [matthewerwin](https://github.com/matthewerwin) in
  [PR #66](https://github.com/apollographql/graphql-tag/pull/66)
- Including yarn.lock file [PowerKiKi](https://github.com/PowerKiKi) in
  [PR #72](https://github.com/apollographql/graphql-tag/pull/72)
- Ignore duplicate fragments when using the Webpack loader [czert](https://github.com/czert) in
  [PR #52](https://github.com/apollographql/graphql-tag/pull/52)
- Fixing `graphql-tag/loader` by properly stringifying GraphQL Source [jnwng](https://github.com/jnwng) in
  [PR #65](https://github.com/apollographql/graphql-tag/pull/65)

## v2.0.0

Restore dependence on `graphql` module [abhiaiyer91](https://github.com/abhiaiyer91) in
[PR #46](https://github.com/apollographql/graphql-tag/pull/46) addressing
[#6](https://github.com/apollographql/graphql-tag/issues/6)

- Added `graphql` as a
  [peerDependency](https://github.com/apollographql/graphql-tag/commit/ac061dd16440e75c166c85b4bff5ba06c79c9356)

## v1.3.2

- Add typescript definitions for the bundledPrinter [PR #63](https://github.com/apollographql/graphql-tag/pull/63)

## v1.3.1

- Making sure not to log deprecation warnings for internal use of deprecated module [jnwng](https://github.com/jnwng)
  addressing [#54](https://github.com/apollographql/graphql-tag/issues/54#issuecomment-283301475)

## v1.3.0

- Bump bundled `graphql` packages to v0.9.1 [jnwng](https://github.com/jnwng) in
  [PR #55](https://github.com/apollographql/graphql-tag/pull/55).
- Deprecate the `graphql/language/parser` and `graphql/language/printer` exports [jnwng](https://github.com/jnwng) in
  [PR #55](https://github.com/apollographql/graphql-tag/pull/55)

## v1.2.4

Restore Node < 6 compatibility. [DragosRotaru](https://github.com/DragosRotaru) in
[PR #41](https://github.com/apollographql/graphql-tag/pull/41) addressing
[#39](https://github.com/apollographql/graphql-tag/issues/39)

## v1.2.1

Fixed an issue with fragment imports. [PR #35](https://github.com/apollostack/graphql-tag/issues/35).

## v1.2.0

Added ability to import other GraphQL documents with fragments using `#import` comments.
[PR #33](https://github.com/apollostack/graphql-tag/pull/33)

## v1.1.2

Fix issue with interpolating undefined values [Issue #19](https://github.com/apollostack/graphql-tag/issues/19)

## v1.1.1

Added typescript definitions for the below.

## v1.1.0

We now emit warnings if you use the same name for two different fragments.

You can disable this with:

```js
import { disableFragmentWarnings } from "graphql-tag";

disableFragmentWarnings();
```

## v1.0.0

Releasing 0.1.17 as 1.0.0 in order to be explicit about Semantic Versioning.

## v0.1.17

- Allow embedding fragments inside document strings, as in

```js
import gql from "graphql-tag";

const fragment = gql`
  fragment Foo on Bar {
    field
  }
`;

const query = gql`
  {
    ...Foo
  }
  ${Foo}
`;
```

See also http://dev.apollodata.com/react/fragments.html

## v0.1.16

- Add caching to Webpack loader. [PR #16](https://github.com/apollostack/graphql-tag/pull/16)

## v0.1.15

- Add Webpack loader to `graphql-tag/loader`.

## v0.1.14

Changes were not tracked before this version.
