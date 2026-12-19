# ip

A single-file Cloudflare Worker for public IP, rDNS/RDAP lookup, edge speed tests, and HTTP request diagnostics.

Live: **https://inderiva.eu.org**

## Features

- **Public IP & Edge Snapshot** — IPv4/IPv6 detection, Cloudflare edge metadata, reverse DNS (PTR via DoH), on-demand dual-stack check, and an inline equirectangular coordinate map.
- **Script-Friendly Endpoints** — Single-line plain text (`/ip`, `/colo`, `/asn`, `/country`, `/city`, `/ua`, `/timezone`, `/tls`, `/protocol`, `/rdns`), ANSI/plain terminal tables (`/cli`, `/?format=text`), and case-insensitive `?fields=` filtering.
- **IP & Domain Lookup** — Direct RDAP registration and Cloudflare DoH DNS/PTR queries (`/<ip>`, `/lookup/<ip-or-domain>`), including IPv4-embedded IPv6 and IDN/Punycode domains.
- **Zero-Storage Edge Speed Test** — `/speed` UI plus `/ping`, streaming `/down?bytes=...`, and streaming sink `POST /up`.
- **HTTP Diagnostics** — Sorted `/headers` inspector and multi-method `/echo` endpoint (64 KiB bounded body with JSON/form parsing).
- **Dynamic SVG Badge** — `/badge.svg` (`?theme=light|dark`, `?show=full|ip|colo`, `?label=...`).
- **Bilingual UI** — Automatic `Accept-Language` detection (`en` / `zh-CN`) with cookie override and `?lang=` parameter, light/dark themes, and zero external dependencies.

## CLI Examples

```bash
curl https://inderiva.eu.org/ip
curl https://inderiva.eu.org/cli
curl "https://inderiva.eu.org/?fields=ip,httpProtocol,colo"
curl https://inderiva.eu.org/1.1.1.1
curl https://inderiva.eu.org/headers
curl -X POST -H "Content-Type: application/json" -d '{"ok":true}' https://inderiva.eu.org/echo
```

## Deploy

Single Worker entrypoint: `work.js` (no KV, D1, or R2 bindings required).

```bash
npx wrangler deploy
```
