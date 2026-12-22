<div align="center">

  <img src="./public/brand/texit_logo_wide_preview.png" alt="TEXITcoin" width="720" />

# TEXITcoin.org

### Honest money. Real work. Your keys.

**The public home of TEXITcoin (TXC): a community-driven, proof-of-work Layer 1 digital currency mined in Texas and built for everyday peer-to-peer use.**

[![Website](https://img.shields.io/badge/website-texitcoin.org-b91c1c)](https://texitcoin.org)
[![Network](https://img.shields.io/badge/network-Scrypt%20proof--of--work-172554)](https://texitcoin.org/proof-of-work)
[![Layer](https://img.shields.io/badge/layer-1%20%2B%20Omni%20Layer%202-172554)](https://texitcoin.org/build)
[![Ecosystem](https://img.shields.io/badge/ecosystem-honest.money-b91c1c)](https://honest.money)
[![Built with Lovable](https://img.shields.io/badge/built%20with-Lovable-6d28d9)](https://lovable.dev)

[Explore TXC](https://texitcoin.org/texit) ·
[Read the Whitepaper](https://texitcoin.org/whitepaper) ·
[Build on TXC](https://texitcoin.org/build) ·
[Choose a Wallet](https://texitcoin.org/wallets) ·
[Join the Pool](https://pool.texitcoin.org)

</div>

---

## Why TEXITcoin?

TEXITcoin is money built around participation rather than permission. The network uses proof-of-work, targets approximately three-minute blocks, and gives miners, merchants, holders, developers, and other community members a direct role in its future.

This repository powers **texitcoin.org**: the project's public website, developer hub, publishing platform, live-call archive, legal-document library, and machine-readable information service.

> **The idea is simple:** useful money should belong to the people who use it—not to a gatekeeper.

## Start here

| I want to…                                 | Go here                                                                          |
| ------------------------------------------ | -------------------------------------------------------------------------------- |
| Understand the project                     | [Discover TEXITcoin](https://texitcoin.org/texit)                                |
| Read the original design                   | [Whitepaper](https://texitcoin.org/whitepaper)                                   |
| See how proof-of-work supports the network | [Proof of Work](https://texitcoin.org/proof-of-work)                             |
| Learn about supply and distribution        | [Tokenomics](https://texitcoin.org/tokenomics)                                   |
| Get a wallet                               | [Wallet Guide](https://texitcoin.org/wallets)                                    |
| Mine TXC                                   | [Mining](https://texitcoin.org/mine) · [Mining Pool](https://pool.texitcoin.org) |
| Build an integration                       | [Developer Hub](https://texitcoin.org/build)                                     |
| Follow project updates                     | [Blog](https://texitcoin.org/blog) · [Videos](https://texitcoin.org/videos)      |
| Watch community calls                      | [Live](https://texitcoin.org/live) · [Zoom Archive](https://texitcoin.org/zoom)  |
| Review public case records                 | [Legal Timeline](https://texitcoin.org/legal)                                    |
| Ask an AI assistant about the site         | [MCP Endpoint](https://texitcoin.org/mcp)                                        |

## TXC at a glance

| Specification                  | Value                                    |
| ------------------------------ | ---------------------------------------- |
| Name                           | **TEXITcoin**                            |
| Ticker                         | **TXC**                                  |
| Network                        | Independent Layer 1 blockchain           |
| Consensus                      | Scrypt proof-of-work                     |
| Target block time              | Approximately 3 minutes                  |
| Maximum supply                 | **353,396,296 TXC**                      |
| Pre-mine                       | None                                     |
| Smallest unit                  | 1 TXC = 100,000,000 sats (8 decimals)    |
| Registered SLIP-0044 coin type | `696969'`                                |
| Token layer                    | Omni Layer 2 on the TEXITcoin blockchain |

The canonical machine-readable summary used by this site lives in [`src/lib/site-facts.ts`](./src/lib/site-facts.ts), with regression checks in [`src/lib/site-facts.test.ts`](./src/lib/site-facts.test.ts).

## Part of the Honest Money Ecosystem

TEXITcoin is one part of the **[Honest Money Ecosystem](https://honest.money)**—a growing family of networks, coins, tools, applications, and services built around self-custody, useful commerce, and open participation.

| Project             | Role in the family                                                                | Learn more                                         |
| ------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------- |
| **TEXITcoin (TXC)** | Scrypt proof-of-work Layer 1 currency and the focus of this website               | [texitcoin.org/build](https://texitcoin.org/build) |
| **ISK**             | An Honest Money Ecosystem network supported by shared ecosystem wallets and tools | [honest.money](https://honest.money)               |
| **ZeroChill (ZCU)** | An Honest Money Ecosystem network with its own builder resources                  | [zerochill.com/build](https://zerochill.com/build) |

For ecosystem integration guidance—including sign-in, wallet connections, calendar sharing, referrals, mailing lists, and other participation standards—visit **[honest.money/api](https://honest.money/api)**.

Read the principles behind the work in the **[Honest Money Manifesto](https://honest.money/manifesto)**.

## The family of tools

The ecosystem is more than a coin. These are some of the public tools that help people hold, move, protect, use, and build with TXC and related networks.

### Wallets and self-custody

| Tool                              | Best for                                                | Link                                                                                |
| --------------------------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| **Honest Money Ecosystem Wallet** | Everyday web and mobile access across TXC, ISK, and ZCU | [mobile.honest.money](https://mobile.honest.money)                                  |
| **TEXITcoin Web Wallet**          | TXC-native bulk transfers and transaction signing       | [wallet.texitcoin.org](https://wallet.texitcoin.org)                                |
| **BeeKeeper Wallet**              | NectarPay merchants and multi-chain self-custody        | [beekeeper.money](https://beekeeper.money)                                          |
| **CryptoPOP Wallet**              | Consumers spending from their own devices               | [wallet.cryptopop.org](https://wallet.cryptopop.org)                                |
| **Vault Seed Protector**          | Protecting seed phrases on a dedicated offline device   | [vault.honest.money](https://vault.honest.money)                                    |
| **Use Your Words**                | Learning about and validating BIP-39 seed phrases       | [words.honest.money](https://words.honest.money)                                    |
| **Cold Storage Coin**             | Long-term, offline TXC storage in physical copper       | [Blockchain Mint](https://blockchainmint.com/product/texitcoin-cold-storage-wallet) |

### Network, payments, and content

| Tool                      | What it provides                                                       | Link                                                     |
| ------------------------- | ---------------------------------------------------------------------- | -------------------------------------------------------- |
| **Block Explorer**        | Blocks, transactions, addresses, and chain history                     | [explorer.texitcoin.org](https://explorer.texitcoin.org) |
| **Mempool + Esplora API** | Live network views, fees, mining data, and public API access           | [mempool.texitcoin.org](https://mempool.texitcoin.org)   |
| **TXC Mining Pool**       | Stratum access, worker statistics, and payouts                         | [pool.texitcoin.org](https://pool.texitcoin.org)         |
| **TXC Swap**              | Swaps involving TXC and other supported assets                         | [swap.honest.money](https://swap.honest.money)           |
| **Omni Layer 2**          | Token issuance and programmable assets anchored to TXC                 | [tokens.texitcoin.org](https://tokens.texitcoin.org)     |
| **Wrapped TXC**           | Wrap and unwrap wTXC                                                   | [wtxc.texitcoin.org](https://wtxc.texitcoin.org)         |
| **streamTXC**             | Video, livestreaming, signed messages, and TXC-anchored content proofs | [streamtxc.com](https://streamtxc.com)                   |
| **TEXITcoin Core**        | Open-source node implementation and network software                   | [GitHub](https://github.com/blockchainmint1/texitcoin)   |

The **[developer hub](https://texitcoin.org/build)** includes integration examples, address and transaction-format guidance, Omni commands, API examples, mining references, and common implementation pitfalls.

## What this website includes

- **Project education** — currency, proof-of-work, tokenomics, leadership, philosophy, FAQs, and the whitepaper.
- **Builder resources** — network specifications, public APIs, node guidance, Omni Layer 2 examples, and ecosystem tooling.
- **News and publishing** — a database-backed blog, draft previews, categories, search, and controlled announcement delivery.
- **Community video** — livestream status, scheduled Honest Money Hour calls, and a searchable archive with transcripts and summaries.
- **Public accountability** — a chronological legal record linking source documents through the site's public IPFS gateway.
- **Market and network information** — public statistics, price displays, exchange links, and network explorers.
- **AI-readable project facts** — an MCP interface with centrally maintained network specifications and public content.
- **Site governance** — privacy, terms, disclosures, site statistics, and administrative workflows.

## Technology

| Area                      | Stack                                                                    |
| ------------------------- | ------------------------------------------------------------------------ |
| UI                        | React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Radix UI                |
| Application               | TanStack Start, TanStack Router, TanStack Query                          |
| Animation and charts      | Framer Motion, Recharts                                                  |
| Backend                   | Lovable Cloud for application data, authentication, and managed services |
| Deployment                | Cloudflare Workers through Vite                                          |
| Content and integrations  | IPFS, Telegram, streamTXC, Honest Money Ecosystem APIs                   |
| Package manager and tests | Bun and Node-compatible test suites                                      |

Server-rendered application logic runs in the **workerd** runtime. Code intended for publication must not depend on Node-only runtime behavior.

## Run locally

### Prerequisites

- [Bun](https://bun.sh) installed
- Access to the project's managed environment configuration for features that need live data or third-party services

### Install and start

Clone this repository, open a terminal in its folder, and run:

```sh
bun install
bun run dev
```

The development server uses the port supplied by the project configuration.

### Useful commands

| Command          | Purpose                            |
| ---------------- | ---------------------------------- |
| `bun run dev`    | Start the development server       |
| `bun test`       | Run the automated tests            |
| `bun run build`  | Create a production build          |
| `bun run lint`   | Check the codebase with ESLint     |
| `bun run format` | Format project files with Prettier |

### Environment configuration

Lovable Cloud supplies managed project configuration in the connected environment. Local development needs the corresponding public browser values and any server-side service configuration required by the feature being tested.

```dotenv
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
```

Optional integrations use their own server-only settings, including `HME_HMAC_SECRET`, `LIVE_PUSH_SECRET_TEXITCOIN`, `TELEGRAM_API_KEY`, `PINATA_JWT`, `BLOG_PREVIEW_TOKEN`, `IPFS_GATEWAY`, and `PUBLIC_SITE_URL`.

**Never commit secrets, private keys, tokens, subscriber data, or a populated `.env` file.** Public publishable keys are not a substitute for server credentials.

## Project map

```text
.
├── public/                    Brand assets, whitepaper, robots and LLM guidance
├── src/
│   ├── assets/                Site imagery and managed asset pointers
│   ├── components/            Reusable interface and site sections
│   ├── data/                  Search, legal timeline, and other structured content
│   ├── integrations/          Lovable Cloud clients and authentication helpers
│   ├── lib/                   Server functions, validation, security, and tests
│   └── routes/                TanStack file routes and public API endpoints
├── AGENTS.md                  Durable engineering rules for this repository
├── roadmap.md                 Current project work and known blockers
└── vite.config.ts             Application and deployment configuration
```

## Contribution guidelines

Improvements are welcome, but this is a live production website. Keep changes narrow, test them, and preserve existing public behavior unless a change explicitly calls for something different.

1. Create a focused branch or working change.
2. Verify user-facing facts against authoritative project sources.
3. Keep **TEXITcoin** spelled exactly that way in public copy.
4. Do not publish drafts or trigger announcements without the owner's explicit approval.
5. Add or update tests when changing permissions, calculations, publishing rules, or network specifications.
6. Run the relevant tests and production build before submitting the change.
7. Do not include secrets, personal information, private legal records, or unpublished content in commits.

For AI assistants and automated contributors, [`AGENTS.md`](./AGENTS.md) contains additional repository-specific rules.

## Security and publishing safeguards

This project includes controls around authenticated administration, public data access, signed webhooks, Telegram command permissions, private draft previews, analytics request validation, and security-focused response headers.

When changing these systems:

- Preserve row-level access controls and verify authorization inside every public handler.
- Keep private records and server credentials out of public responses.
- Require explicit approval before publishing or distributing content.
- Introduce restrictive browser policies in report-only mode first so preview framing and media playback remain intact.
- Report suspected vulnerabilities privately to the project owners rather than publishing sensitive details in a public issue.

## Project policies

- [Privacy](https://texitcoin.org/privacy)
- [Terms](https://texitcoin.org/terms)
- [Disclosures](https://texitcoin.org/disclosures)
- [Honest Money Manifesto](https://honest.money/manifesto)

## License

No open-source license file is currently included in this repository. Contact the project owners before copying, redistributing, or reusing proprietary code, artwork, written content, or brand assets.

## Continue building with Lovable

This project is developed with [Lovable](https://lovable.dev). Open the [project editor](https://lovable.dev/projects/34565094-3905-4629-b19a-ad31bb8bb153) to describe changes, review the live preview, and keep the repository synchronized.

---

<div align="center">

**Digital · Decentralized · Peer-to-peer**

Part of the **[honest.money ecosystem](https://honest.money)**.

[TEXITcoin](https://texitcoin.org) ·
[Build on TXC](https://texitcoin.org/build) ·
[ZeroChill](https://zerochill.com/build) ·
[X / Twitter](https://x.com/texitcoin) ·
[YouTube](https://www.youtube.com/@TEXITcoinOfficial)

</div>
