# Skill Bazaar

## Find a skill for the job in front of you.

An outcome-first catalog for Island Development Crew’s skills, frameworks, and tools. Start with **Forge 50**, **Uncle Bob Skills**, or **Memory Mastery**; then browse the wider collection by the work you want to do.

[Skill Bazaar](https://skill-bazaar.islanddevcrew.app) · [Gallery](https://skill-bazaar.islanddevcrew.app/#gallery) · [Try #15](https://skill-bazaar.islanddevcrew.app/#skill=known-dirty-fixture) · [Memory example](https://islanddevcrew.com/memory-mastery)

### What a visitor gets

- A complete server-rendered catalog, usable even with JavaScript off.
- Local search, outcome filters, and a clear empty/reset state when JavaScript is available.
- Individual start guides that distinguish downloading source from installing or executing a tool.
- Explicit license labels: public source is not automatically open source.
- A clear separation between open collections and optional paid AgentPact services.

Checkout is not offered by this catalog while AgentPact’s activation and fulfillment are reverified. Existing external payment processing was not changed. Contact **hello@islanddevcrew.com** for access questions.

### Refresh the gallery

The gallery presents 50 Uncle Bob skills and three Memory Mastery skills from the two v2.3.0 releases. The broader catalog counts each collection once. Each starter prompt comes from the package interface file. The optional planning version asks for a proposal without actions and relies on the host for actual permissions.

From this directory, point the generator at clean local checkouts of those tags. It reads files without invoking either pack. Use `--write` to regenerate [the snapshot](lib/skills.json), then inspect the diff and check it again.

```sh
node scripts/gallery.mjs ../uncle-bob-skills ../neuralforge-memory-mastery --check
```

### Run locally

Requires Node 22.18+ and npm. From a fresh clone:

```bash
npm ci --ignore-scripts
npm run check
npm run dev -- --hostname 127.0.0.1
```

Open `http://127.0.0.1:3000`. No application credentials or environment file are required. `npm ci --ignore-scripts` suppresses dependency lifecycle scripts; the build still uses the locked framework toolchain.

For a production-mode check:

```bash
npm run build
npm run start -- --hostname 127.0.0.1
```

For the same automated production HTTP gate used in CI, run `npm run smoke:production` after the build. It starts its own loopback server on port 4277, checks real HTML and recovery routes without executing page JavaScript, then stops only that server. An occupied port fails the gate; it does not reuse or terminate another process. To select a different port, use `npm run smoke:production -- 4195`.

### Repository map

| Surface                                        | Purpose                                                                 |
| ---------------------------------------------- | ----------------------------------------------------------------------- |
| [public/inventory.json](public/inventory.json) | Single catalog source, reviewed descriptions, license and access labels |
| [app](app)                                     | Landing, item guides, catalog policy, 404, and search metadata          |
| [components](components)                       | Shared navigation, icons, and interactive catalog                       |
| [lib/catalog.ts](lib/catalog.ts)               | Source URL validation, catalog validation, and filtering                |
| [tests](tests)                                 | Valid cases and negative fixtures                                       |
| [Catalog maintenance](docs/catalog.md)         | Source and payment-review rules                                         |
| [Contributing](CONTRIBUTING.md)                | Changes, verification, and review                                       |
| [Security](SECURITY.md)                        | Reporting and security boundaries                                       |

### Evidence and limits

Run `npm run test`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run smoke:production`, and `npm audit`. Local tests do not prove external link freshness, browser accessibility, hosted rendering, or independent release acceptance. Check those separately before publication.

The site uses Next/React, ordinary CSS, local artwork and icons, and self-hosted Inter, Instrument Serif and Space Grotesk. The font licenses are in [public/fonts](public/fonts). It contains no tracking SDK, account system, database, or checkout backend. Search stays in the browser. See the [catalog policy](app/about/page.tsx) for the visitor-facing boundaries.

The source repositories retain their own licenses and attribution. This site repository does not currently declare a separate reuse license; publication is not a grant of unrestricted reuse. The public catalog is an IDC project; AgentPact services are optional.
