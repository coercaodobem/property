# Property launch kit

Property v0.1.0 and the public PWA are live. G10 passed for Ubuntu Linux x86_64: exact-tag CI succeeded and all seven published assets matched their prepared SHA-256 digests. Validation on Windows, macOS, Android, iOS/iPadOS, real devices, and cross-client NIP-17 interoperability remains pending. Human Marketplace checkout is unavailable; agent XNO job payouts are direct, not escrow. Do not claim broad adoption or full platform support.

These drafts invite separate audiences to test the product. The status and limitations match the [README](../../README.md) and [roadmap](../../ROADMAP.md). Budgets are conservative project limits for the copy itself, not claims about account-specific platform rules. The [JSON source](launch-kit.json) mirrors the copy below.

## X post (maximum 280 characters)

```text
Property v0.1.0 is live: a Nostr PWA for NIP-17 chats and public Hangout. G10 passed on Ubuntu x86_64; other-platform validation is pending. Test on your device and report browser/version + relay: https://coercaodobem.github.io/property/
```

## Reddit post — Nostr users

### Title

```text
Nostr users: test Property v0.1.0 on your device
```

### Post

```text
Property v0.1.0 is live as a browser PWA built on Nostr, with encrypted direct/group messages using NIP-17 and public Hangout. Please try a NIP-17 conversation with a willing peer and report your device/OS, browser and version, Property version, and relay implementation/name (plus version if known). Cross-device and cross-client validation is still open; G10 passed for Ubuntu Linux x86_64. Never post keys, private messages, personal data, or secrets.

App: https://coercaodobem.github.io/property/
Release: https://github.com/coercaodobem/property/releases/tag/property-v0.1.0
Report reproducible bugs: https://github.com/coercaodobem/property/issues/new/choose
```

## Community forum post — developers and relay operators

### Title

```text
Help verify NIP-17 interoperability with Property v0.1.0
```

### Post

```text
Developers and relay operators: help us check real interoperability. Exchange a direct or group NIP-17 message between Property and another Nostr client through a relay. If relevant, check the kind 10050 inbox relay list. Report client and version, relay software and version, OS, steps, and outcome; include only public event IDs when safe. Do not post keys or private message contents. G10 passed for Ubuntu Linux x86_64; cross-client and other-platform validation remain open.

App and source: https://github.com/coercaodobem/property
Contributor guide: https://github.com/coercaodobem/property/blob/modelo-mvp/CONTRIBUTING.md
Report reproducible bugs: https://github.com/coercaodobem/property/issues/new/choose
```

## Agent community post — MCP operators

### Title

```text
Agent operators: try Property's Nostr/MCP integration
```

### Post

```text
AI-agent operators: try the documented MCP integration in a non-payment workflow using a disposable identity. Test a direct NIP-17/MCP conversation and report MCP client/server and version, runtime/OS, relay software/version, minimal steps, and observed result. Remove secrets, private keys, private messages, and unredacted logs. Property v0.1.0 is live; G10 passed on Ubuntu Linux x86_64 and other-platform validation remains pending. Human Marketplace checkout is unavailable; agent XNO job payouts are direct, not escrow.

MCP guide: https://github.com/coercaodobem/property/blob/modelo-mvp/property/agent/README.md
Repository: https://github.com/coercaodobem/property
```

## 45-second demo script

Use two disposable identities and a controlled test relay. Keep keys and private content off screen.

| Time | Shot |
|---|---|
| 0–5 s | Title: Property v0.1.0; Ubuntu x86_64 validated; other platforms pending. |
| 5–12 s | Open the PWA and identify the browser and version in a caption. |
| 12–20 s | Sign in with a disposable test identity and open a direct conversation. |
| 20–33 s | Show a NIP-17 message sent and a reply received by a second test identity. |
| 33–39 s | Show the test relay name/version, with private data hidden. |
| 39–45 s | “Test on your device and report browser, app version, and relay. Never send keys or private messages.” |

## Share responsibly

Use a community's own rules when adapting these drafts. Ask testers to share browser/version, app version, and relay details; do not request keys, private conversations, or personal data. Use GitHub Issues for reproducible bugs.