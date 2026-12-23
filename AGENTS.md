<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

<!-- TRIGGER.DEV SKILLS START -->
## Trigger.dev agent skills

This project has Trigger.dev agent skills installed in `.agents/skills/`. Before writing or changing Trigger.dev code (background tasks, scheduled tasks, realtime, or chat.agent AI agents), load the most relevant skill: `trigger-chat-agent-advanced`, `trigger-cost-savings`, `trigger-getting-started`, `trigger-authoring-tasks`, `trigger-authoring-chat-agent`, `trigger-realtime-and-frontend`.
<!-- TRIGGER.DEV SKILLS END -->

## Installed agent skills

Before starting a task that matches one of these skills, read its instructions from `.agents/skills/<skill-name>/SKILL.md` and follow them. Use the narrowest relevant skill; load more than one when a task spans areas. The installed skills are:

- **Planning:** `grill-me` for sharpening a plan or design through focused questions.
- **UI and design:** `shadcn` for shadcn components and projects; `migrate-radix-to-base` for migrating Radix UI to Base UI; `web-design-guidelines` for reviewing interface code against web interface guidelines.
- **React and performance:** `vercel-react-best-practices` for React and Next.js performance work; `vercel-composition-patterns` for component composition; `vercel-react-view-transitions` for React View Transitions; `vercel-react-native-skills` for React Native work.
- **Vercel:** `deploy-to-vercel` for deployment; `vercel-cli-with-tokens` for token-authenticated Vercel CLI work; `vercel-optimize` for cost and performance optimization.
- **Neon:** `neon` for general Neon work; `neon-postgres` for Postgres; `neon-auth` for authentication; `neon-functions` for serverless functions; `neon-object-storage` for object storage; `neon-realtime` for realtime; `neon-ai-gateway` for AI Gateway.
- **Trigger.dev:** `trigger-getting-started`, `trigger-authoring-tasks`, `trigger-authoring-chat-agent`, `trigger-chat-agent-advanced`, `trigger-cost-savings`, and `trigger-realtime-and-frontend`. Read the skill that matches the Trigger.dev task before changing related code.
- **Writing:** `writing-guidelines` for reviewing or improving documentation and prose.

## Project structure and architecture

- Keep application code in `src/`; keep framework and tool configuration at the repository root. Use the existing App Router under `src/app` for URL routes and Next.js special files. Keep `src/trigger` for Trigger.dev tasks, `src/lib` for shared server or cross-feature utilities, and `src/components/ui` for reusable UI primitives.
- Organize new routes by route segment and feature. Colocate route-specific components, schemas, and helpers near the route when they are only used there; promote code to a shared location only when multiple features use it or a clear boundary benefits from central ownership. Use route groups for organization/layouts without changing URLs, and private folders (such as `_components`) where they clarify intent.
- Keep `page.tsx`, `layout.tsx`, and route handlers focused on HTTP/UI composition. Put business rules and database access in small, named server modules. Centralize database access behind a data-access layer so authorization, query shape, and output fields can be reviewed in one place. Mark modules that must never enter a client bundle with `import 'server-only'`.
- Prefer Server Components by default. Add a Client Component only for browser state, event handlers, or browser-only APIs, and keep the client boundary as small as practical. Pass serializable, minimal view data across that boundary; do not pass database rows or secrets wholesale.
- Avoid creating folders, layers, or abstractions before the project needs them. Follow established local naming and import conventions; do not move unrelated files or introduce a second architecture during a feature change.

## Security requirements

- Treat every Route Handler, Server Action, Trigger task entry point, and other externally invokable operation as a public boundary. Validate input on the server, authenticate the caller, and authorize the requested resource/action at that boundary on every invocation. A hidden button, protected page, middleware/proxy check, or unguessable action identifier is not sufficient authorization.
- Use a trusted schema or equivalent explicit checks for untrusted input, including type, format, length, range, and business constraints. Reject invalid data early. Use parameterized database queries; validation does not replace parameterization. Enforce ownership and tenant scope in the data-access operation as well as the UI.
- Keep credentials and privileged logic server-side. Never expose secrets in client components, `NEXT_PUBLIC_*` variables, responses, logs, screenshots, or committed files. Read deployment-specific values from environment/configuration, validate required settings at the server boundary, and keep `.env*` ignored. Use least-privilege database/API credentials and avoid returning raw database records when a small DTO will do.
- Return generic, safe errors to clients; do not expose stack traces, SQL, provider responses, tokens, or personal data. Log only what is needed to diagnose the issue, with sensitive fields removed. Apply rate limits and request/body limits to public or expensive operations using a shared or provider-backed mechanism when deployed across instances.
- Protect state-changing requests from CSRF and validate redirect destinations, upload types/sizes, and externally supplied URLs where applicable. Do not add broad trusted-origin exceptions. Add a Content Security Policy and other security headers when the deployment and app features allow them; test policies against required scripts and assets.
- Do not use GET requests for state changes. Avoid rendering side effects. For cookies/session handling, use the installed Next.js/auth-provider guidance and secure cookie settings appropriate to the deployment.
- Check dependency provenance and maintenance before adding packages. Prefer existing dependencies and platform features; keep lockfiles in sync. Never disable type checks, lint rules, TLS checks, or security controls merely to make a change pass.

## DRY and maintainable development

- Keep one authoritative source for business rules, validation schemas, permission checks, shared constants, and data mapping. Reuse that logic from UI, Server Actions, Route Handlers, and jobs instead of reimplementing it at each entry point.
- Remove real duplication when behavior is the same and likely to change together. Do not force unrelated code into a generic helper just because lines look similar; abstractions should make the rule easier to find, test, and change.
- Prefer small, explicit functions and clear types. Name functions after their behavior, keep modules cohesive, and separate I/O from pure transformations where doing so improves clarity. Avoid hidden global state and avoid coupling UI components directly to database/provider details.
- Make the smallest complete change that solves the request. Preserve existing public behavior unless the task requires changing it, and update all affected call sites and docs. Do not add dependencies, configuration, or speculative frameworks without a concrete need.
- After every code change, run the repository's most relevant available tests and checks. If a check fails or an error appears, reproduce it when possible, fix the underlying cause, and rerun the checks. If no automated test covers the change, run the closest available check or verify the affected behavior manually. Never report a check as passing unless it ran successfully; state what was and was not checked.
- Before finishing code work, inspect the diff for unrelated changes, duplicated logic, secret exposure, and missing error/empty/loading states.

## Sources for these practices

- [Next.js project structure and organization](https://nextjs.org/docs/app/getting-started/project-structure)
- [Next.js data security](https://nextjs.org/docs/app/guides/data-security)
- [Next.js authentication](https://nextjs.org/docs/app/guides/authentication)
- [Next.js production checklist](https://nextjs.org/docs/app/guides/production-checklist)
- [OWASP Secure Product Design Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secure_Product_Design_Cheat_Sheet.html)
- [The Twelve-Factor App: Config](https://12factor.net/config)

The installed Next.js version and its local docs are authoritative for framework-specific APIs. Re-check the relevant `node_modules/next/dist/docs/` guide before changing framework code, since online documentation may describe a newer release.
