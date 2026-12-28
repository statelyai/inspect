# @statelyai/inspect

The inspector for XState v5 actors. For XState v6, use `createInspector` from `@statelyai/sdk/inspect` instead. This package gets fixes for v5 users.

## Commands

```sh
pnpm install
pnpm test --run
CI=1 pnpm verify  # types, tests, build, and package check
pnpm changeset    # required for changes that users notice
```

Without `CI=1`, the tests inside `pnpm verify` stay in watch mode and it never finishes.

## Where things live

- `src/createInspector.ts`: the core inspector and its options.
- `src/browser.ts`, `src/webSocket.ts`, `src/createSkyInspector.ts`: how events are sent: to a window or iframe, over a WebSocket, or through Stately Sky.
- `src/server.ts`: the WebSocket server that relays events between clients.

## Rules

- Keep `#uuid` external in `tsdown.config.ts`. `package.json` maps it to the built copy of `src/uuid-node.ts` or `src/uuid-browser.ts` in `dist/`, so bundling it breaks one platform.
- Update `README.md` with any change to options or exports.
