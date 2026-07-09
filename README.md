# grpcmicroservice

Monorepo containing NestJS microservices and shared libraries for a gRPC + Kafka based notification system.

## What this repo contains

- `apps/api-gateway` — API gateway (HTTP) that proxies / authenticates and forwards requests.
- `apps/notification-service` — notification microservice (kafka, email channels, consumers).
- `apps/user` — user service with gRPC endpoints and user logic.
- `libs` — shared libraries: `common`, `database`, `kafka`, `notification-contracts`, `proto` and helpers.
- `proto` / `libs/proto` — .proto files and generated TypeScript definitions.

## Prerequisites

- Node.js (recommended >= 18)
- npm (or your preferred package manager)
- For proto generation: `grpc-tools` and `ts-proto` are listed in `devDependencies` and used by the `proto:generate` script.

## Quick start

Install dependencies:

```bash
npm install
```

Generate TypeScript code from proto files (updates `libs/proto/generated`):

```bash
npm run proto:generate
```

Build the repository:

```bash
npm run build
```

Run in development (watch mode):

```bash
npm run start:dev
```

Run the API gateway in production (built output):

```bash
npm run start:prod
```

Notes:
- `start:dev` uses the Nest CLI watch mode and will reload apps when source files change.
- `start:prod` currently starts the compiled API gateway binary at `dist/apps/api-gateway/main`.

## Scripts

- `npm run build` — compile TypeScript to `dist`
- `npm run start`, `start:dev`, `start:prod` — start the application(s)
- `npm run proto:generate` — regenerate protos into `libs/proto/generated`
- `npm run test`, `npm run test:e2e`, `npm run test:cov` — run tests
- `npm run lint`, `npm run format` — lint and format code

## Testing

Unit and integration tests are configured with Jest. Run:

```bash
npm run test
npm run test:e2e
```

## Development tips

- Environment configuration is handled via `@nestjs/config` in each app — check each app's `src` folder for environment keys.
- Shared code is in `libs/*`. Keep common utilities and DTOs in `libs/common` and shared schemas in `libs/database`.
- Proto files live in `proto/` and `libs/proto/`; run the proto generation script after changing `.proto` files.

## Where to look next

- API gateway entry: `apps/api-gateway/src/main.ts`
- Notification service: `apps/notification-service/src`
- User service (gRPC): `apps/user/src`
- Shared libraries: `libs/`

If you'd like, I can also:
- add per-service run scripts to `package.json` (e.g. `start:dev:api-gateway`),
- add a quick local docker-compose for Kafka/Redis/Mongo used by the services, or
- generate the protos now and commit `libs/proto/generated`.

---
Updated README to reflect repository structure and common workflows.
