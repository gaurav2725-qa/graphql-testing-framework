# GraphQL Testing Framework

A self-contained GraphQL example with an in-memory task fixture. Tests cover
queries, mutations, and schema validation without a remote API or credentials.

## Description and workflow

**Description:** A self-contained GraphQL example that tests queries, mutations, and schema validation with
an in-memory task fixture.

**Workflow:**
1. Tests initialize the in-memory fixture and GraphQL schema.
2. The suite exercises query and mutation operations and validates schema behavior.
3. The demo is local and does not call a remote API or require credentials.

**Run and validate:** Install dependencies with `npm ci`, then run
   `npm test`. Use `npm run demo` for the local example.

## Run locally

Requires Node.js 20 or newer.

```sh
npm ci
npm test
npm run demo
```

The sample is intended to demonstrate GraphQL operation testing. It is not a
production service or a test suite for an external API.
