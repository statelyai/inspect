# @statelyai/inspect

## 0.7.3

### Patch Changes

- [#61](https://github.com/statelyai/inspect/pull/61) [`a0ad4d6`](https://github.com/statelyai/inspect/commit/a0ad4d6f515eca900a88180115d39e4edd1f9fa5) Thanks [@davidkpiano](https://github.com/davidkpiano)! - Warn once per inspector when it receives XState v6 events. For v6, use `createInspector` from `@statelyai/sdk/inspect`.

## 0.7.2

### Patch Changes

- [#56](https://github.com/statelyai/inspect/pull/56) [`816a1a1`](https://github.com/statelyai/inspect/commit/816a1a1e8feed4fd7aa5d103d64a261873c5fd72) Thanks [@davidkpiano](https://github.com/davidkpiano)! - Remove the `uuid` dependency in favor of the platform-native `crypto.randomUUID()`, clearing CVE-2026-41907 flagged by downstream security scanners. A `#uuid` subpath import resolves to `node:crypto` in Node and the global `crypto` in browser/worker environments.

## 0.7.1

### Patch Changes

- [`e79da70`](https://github.com/statelyai/inspect/commit/e79da7019393c63e556fad8d44c67928cd83ee2c) Thanks [@davidkpiano](https://github.com/davidkpiano)! - Fix remove-node-module-import

## 0.7.0

### Minor Changes

- [`bcb4666`](https://github.com/statelyai/inspect/commit/bcb4666edd555f25802de4979092585d95fb06d6) Thanks [@davidkpiano](https://github.com/davidkpiano)! - ### Breaking changes

  - **ESM-only**: the package is now `"type": "module"` and ships `.mjs` / `.d.mts`. Use `import` / `import()` instead of `require()` for `@statelyai/inspect` and `@statelyai/inspect/server`.

  ### Features

  - Add **`createInspectorServer()`** for Node.js inspection via WebSocket; import from **`@statelyai/inspect/server`**. The server relays inspection events to the Stately inspector UI in the browser (with buffering and replay for late connections).

  ### Fixes

  - **`createWebSocketInspector()`** now starts the WebSocket connection reliably.
  - **`stop()`** no longer throws if called before **`start()`**.
  - Remove noisy **`console.log`** calls from the WebSocket adapter and receiver.

  ### Chores

  - Build with **tsdown** (Rolldown) instead of tsup; align tooling with **`@statelyai/graph`** (pnpm 10, Node 24 in CI, frozen lockfile, **`pnpm verify`**, **publint**).
  - Release workflow uses **npm trusted publishing (OIDC)**; drop long-lived **`NPM_TOKEN`** from Actions.

## 0.7.0

### Minor Changes

- [#50](https://github.com/statelyai/inspect/pull/50) [`5c9a711`](https://github.com/statelyai/inspect/commit/5c9a7112150093e3e900e930ceba657c2c8317b6) Thanks [@davidkpiano](https://github.com/davidkpiano)! - Add `createInspectorServer()` for inspecting Node.js apps via WebSocket. Import from `@statelyai/inspect/server`. The server relays inspection events to the Stately inspector UI in the browser.

  - Add `createInspectorServer()` with event buffering and replay
  - Fix `createWebSocketInspector()` not auto-starting the WebSocket connection
  - Fix `stop()` crash when called before `start()`
  - Remove noisy `console.log` calls from WebSocket adapter and receiver

## 0.6.0

### Minor Changes

- [#48](https://github.com/statelyai/inspect/pull/48) [`e1e45ed`](https://github.com/statelyai/inspect/commit/e1e45edcfbd0c99d4b672a3ecbbbfec8aa051613) Thanks [@davidkpiano](https://github.com/davidkpiano)! - Fixed DOM serialization issues that could cause the inspector to freeze when HTML elements or deeply nested structures were included in state context. Added `serializationDepthLimit` option (default: 10) to prevent infinite recursion during serialization. HTMLElement instances are now safely converted to their `outerHTML` string representation.

## 0.5.2

### Patch Changes

- [#39](https://github.com/statelyai/inspect/pull/39) [`70430ee`](https://github.com/statelyai/inspect/commit/70430eeffc11fb43a0bcabbb9d1d7737961160c0) Thanks [@davidkpiano](https://github.com/davidkpiano)! - Update XState to 5.18.2

## 0.5.1

### Patch Changes

- [#34](https://github.com/statelyai/inspect/pull/34) [`ca30b6f`](https://github.com/statelyai/inspect/commit/ca30b6f830c2714d0878e51dd5be42457c087151) Thanks [@davidkpiano](https://github.com/davidkpiano)! - Update XState to 5.17.1

## 0.5.0

### Minor Changes

- [#32](https://github.com/statelyai/inspect/pull/32) [`6f7b65a`](https://github.com/statelyai/inspect/commit/6f7b65aff86320575e626e769bb7baf4a20b7669) Thanks [@davidkpiano](https://github.com/davidkpiano)! - Added new options `sanitizeContext` and `sanitizeEvent` to the inspector configuration. These options allow users to sanitize sensitive data from the context and events before they are sent to the inspector, and also to remove non-serializable data.

  Example usage:

  ```typescript
  const inspector = createInspector({
    sanitizeContext: (context) => {
      // Remove sensitive data from context
      const { password, ...safeContext } = context;
      return safeContext;
    },
    sanitizeEvent: (event) => {
      // Remove sensitive data from event
      if (event.type === "SUBMIT_FORM") {
        const { creditCardNumber, ...safeEvent } = event;
        return safeEvent;
      }
      return event;
    },
  });
  ```

## 0.3.1

### Patch Changes

- [#27](https://github.com/statelyai/inspect/pull/27) [`39279fe`](https://github.com/statelyai/inspect/commit/39279fe6680904f8773331fc7b42a5dbf099a7b8) Thanks [@davidkpiano](https://github.com/davidkpiano)! - Revert serialization changes

## 0.3.0

### Minor Changes

- [#24](https://github.com/statelyai/inspect/pull/24) [`9cfc0b3`](https://github.com/statelyai/inspect/commit/9cfc0b3d8f6703de46dd030fe271f2516e36d1d1) Thanks [@davidkpiano](https://github.com/davidkpiano)! - The `serialize` option will now pre-serialize the event using `superjson` before the custom serialization.

## 0.2.5

### Patch Changes

- [#21](https://github.com/statelyai/inspect/pull/21) [`a225b37`](https://github.com/statelyai/inspect/commit/a225b37c7e466091528bcf275b57488f144b1f47) Thanks [@davidkpiano](https://github.com/davidkpiano)! - Do not warn for XState events

## 0.2.4

### Patch Changes

- [#18](https://github.com/statelyai/inspect/pull/18) [`7d569b1`](https://github.com/statelyai/inspect/commit/7d569b111207d2f9999f2cfa9e270b0c93dc9b9c) Thanks [@davidkpiano](https://github.com/davidkpiano)! - Do not crash on unhandled inspection event type

## 0.2.3

### Patch Changes

- [#12](https://github.com/statelyai/inspect/pull/12) [`c878733`](https://github.com/statelyai/inspect/commit/c8787338e100f45649b14eae49f3eddacefd7df9) Thanks [@mellson](https://github.com/mellson)! - Adds `createSkyInspector`, which allows you to inspect machines in Node or the browser. The inspection will send the events to a server backend through websockets and allows you to open and share a live inspection URL.

## 0.2.2

### Patch Changes

- [#15](https://github.com/statelyai/inspect/pull/15) [`b20b7b7`](https://github.com/statelyai/inspect/commit/b20b7b71722f4f3a68ee17cfad471d89bc1f0e2e) Thanks [@davidkpiano](https://github.com/davidkpiano)! - Use `safe-stable-stringify` everywhere applicable

- [#13](https://github.com/statelyai/inspect/pull/13) [`9d9229d`](https://github.com/statelyai/inspect/commit/9d9229dcd6a83a8d32d65c4f9eca084e7f5b66b0) Thanks [@davidkpiano](https://github.com/davidkpiano)! - Replace fast-safe-stringify with stable-safe-stringify

## 0.2.1

### Patch Changes

- [#8](https://github.com/statelyai/inspect/pull/8) [`ea5bab4`](https://github.com/statelyai/inspect/commit/ea5bab45c581cb8bf76af0c610258bf1c4250466) Thanks [@davidkpiano](https://github.com/davidkpiano)! - Safely stringify snapshots from XState events to deal with circular references

- [#9](https://github.com/statelyai/inspect/pull/9) [`12fe68e`](https://github.com/statelyai/inspect/commit/12fe68efd528d63999e157c4711e6b108e650808) Thanks [@mellson](https://github.com/mellson)! - Update to the latest version of XState and move it to peer dependencies.

## 0.2.0

### Minor Changes

- 3fe7315: Handle window being undefined when trying to create a browser inspector in isomorphic (server/browser) environments
