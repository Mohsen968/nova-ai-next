# NOVA AI Next

A lightweight Persian-first personal AI assistant built for Cloudflare Workers. The project keeps the browser UI dependency-free and uses Workers AI plus D1 for chat history.

## Features
- Persian, responsive dark interface; no frontend framework or build step.
- Workers AI chat using `@cf/zai-org/glm-4.7-flash`.
- D1-backed, per-session conversation history.
- Bearer-key access gate; no public unauthenticated chat endpoint.
- Input validation, bounded context, per-session request throttling, safe text rendering.
- Health endpoint and Node.js unit tests.
- GitHub Actions checks on pushes and pull requests.

## Cloudflare setup
This repository is source-complete, but it cannot be deployed until it is connected to your Cloudflare account. No account token or secret is included in Git.

1. Create a D1 database named `nova-ai-next` in the Cloudflare dashboard.
2. Copy its database ID into `wrangler.jsonc`, replacing `REPLACE_WITH_D1_DATABASE_ID`.
3. In a terminal with Wrangler authenticated, run:
   ```sh
   npx wrangler d1 migrations apply nova-ai-next --remote
   npx wrangler secret put APP_API_KEY
   npx wrangler deploy
   ```
   Choose a long random value for `APP_API_KEY`; enter the same value in the app's access dialog.
4. Workers AI must be enabled for the account. The AI binding is configured as a remote binding in `wrangler.jsonc`.

## Local checks
Requires Node.js 20 or newer:
```sh
npm run check
```

## API
- `GET /api/health` — public liveness check.
- `GET /api/history` — requires Bearer key and `x-session-id`.
- `DELETE /api/history` — permanently clears the current session's messages.
- `POST /api/chat` — requires Bearer key and `x-session-id`; JSON body: `{"message":"..."}`.

The session identifier is generated in the browser. The access key is held in sessionStorage, not committed to the repository. For a multi-user public product, replace the shared-key gate with individual authentication before launch.

## Security notes
- Never commit `.dev.vars`, API keys, Cloudflare tokens, or database credentials.
- Keep this Worker private to the intended users by protecting the access key.
- The current model is configurable in `src/index.js`.
- Chat history is retained in D1 until you add a retention/clear-history policy. Back up or delete data according to your needs.

## License
MIT