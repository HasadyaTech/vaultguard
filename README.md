<div align="center">

# VaultGuard

### Zero-Knowledge, Local-First Windows Password & Digital Vault Manager

**Own your passwords. Zero forced cloud. Zero yearly rent. Ready-to-launch commercial software suite.**

[![Platform](https://img.shields.io/badge/Platform-Windows%2010%20%2F%2011%20(x64)-0078D4?style=flat-square)](#)
[![Stack](https://img.shields.io/badge/Stack-C%23%20%2F%20.NET%209%20WPF%20%2B%20SQLite-512BD4?style=flat-square)](#)
[![Crypto](https://img.shields.io/badge/Crypto-Argon2id%20%2B%20HKDF%20%2B%20AES--256--GCM-10B981?style=flat-square)](#)
[![Tests](https://img.shields.io/badge/Automated%20Tests-44%20%2F%2044%20Passing-10B981?style=flat-square)](#)
[![Status](https://img.shields.io/badge/Status-Available%20for%20Acquisition-F59E0B?style=flat-square)](#-available-for-acquisition)

**[🌐 Live Product Website](https://hasadyatech.github.io/vaultguard/)** &middot; **[🔒 Privacy Policy](https://hasadyatech.github.io/vaultguard/privacy.html)** &middot; **[📄 Terms of Service](https://hasadyatech.github.io/vaultguard/terms.html)** &middot; **[💼 Acquisition Inquiry](#-available-for-acquisition)**

</div>

---

> **Notice to Visitors & Buyers:** This public repository is the official **product showcase and release distribution page** for **VaultGuard**, developed by **HasadyaTech** (owned by **Raed Hasadya**). The full proprietary source code is held in a private repository and is **available for full IP acquisition**. See [Available for Acquisition](#-available-for-acquisition) below.

## Product Preview

![VaultGuard Autofill & Live 2FA TOTP](screenshots/01-autofill-and-vault.png)

| Watchtower Security & Compliance | Generator & Quick Access Auto-Type | BYOS Sync & Zero Telemetry |
| :---: | :---: | :---: |
| ![Watchtower](screenshots/02-watchtower-security.png) | ![Generator & Quick Access](screenshots/03-quick-access-and-generator.png) | ![BYOS Sync & Privacy](screenshots/04-byos-sync-and-privacy.png) |

---

## What Is VaultGuard?

**VaultGuard** is a native Windows zero-knowledge password, 2FA, and developer secrets manager engineered as a local-first, privacy-focused commercial alternative to cloud-only subscription password managers.

Unlike cloud-only Electron password managers that charge recurring per-seat rent and hold user vaults on vendor servers, VaultGuard stores every vault locally in an **Argon2id + AES-256-GCM encrypted SQLite database** with optional **BYOS (Bring Your Own Storage)** encrypted sync, native Win32 hardening, offline **Ed25519** licensing, and zero telemetry.

---

## Complete Turnkey Commercial Stack (Included in Acquisition)

VaultGuard is **not a prototype or MVP** — it is a complete, end-to-end commercial product suite ready to brand, code-sign, and sell:

| Component | Description |
| --- | --- |
| **Windows Desktop App** (`VaultGuard.exe`) | Native C# / .NET 9 WPF dark-sapphire UI with multi-vault management, 8 item categories, live 2FA TOTP, password generator + Diceware passphrases, encrypted attachments, Watchtower health & HIBP k-anonymity breach checks, System Tray + Start with Windows, Windows Hello unlock, and `Ctrl+Shift+Space` Quick Access Auto-Type. |
| **Dual-Key 2SKD + Paper Emergency Kit PDF** | Combines Master Password + 135-bit Secret Key (Argon2id + HKDF-SHA256) and generates a QR-ready, printable offline Emergency Kit PDF locally. |
| **Chrome & Edge MV3 Autofill Extension** | Manifest V3 extension with Closed Shadow DOM UI, strict eTLD+1 phishing protection, live TOTP autofill, credential save prompts, and registered Chrome Web Store ID (`ppjcljfpglhepifkjojjloilfnlgbmcg`). |
| **OS Native Messaging Bridge** (`VaultGuard.NativeHost.exe`) | Zero open TCP/localhost ports — communicates exclusively over a per-user ACL-protected Windows Named Pipe with per-launch 256-bit CSPRNG session authentication. |
| **Developer Secrets CLI** (`vg.exe`) | Zero-`.env` workflow (`vg status`, `vg list`, `vg get`, `vg run --item ... -- <cmd>`) that injects secrets directly into child processes while blocking dangerous env-hijack variables. |
| **BYOS Encrypted Multi-PC Sync** | Automatic background & manual delta sync using AES-256-GCM authenticated `.vgenc` blobs over OneDrive, Dropbox, Syncthing, local NAS, or S3 / Cloudflare R2 (SigV4). |
| **SMB Watchtower Compliance PDF** | Generates audit-ready SOC 2 / ISO 27001 / cyber-insurance PDF reports with **zero plaintext secrets** ever exported. |
| **Offline Ed25519 Licensing & Fulfillment** | Zero-phone-home RFC 8032 Ed25519 `VG1.*` licenses (Free Personal, Pro Lifetime \$49, SMB Team \$249/yr flat), offline CRL revocation, monotonic clock guard, zero-dependency **Cloudflare Worker** webhook for Lemon Squeezy, CLI ledger (`VaultGuard.LicenseTool`), and **Private Localhost Admin Web Dashboard**. |
| **Signed Offline-Verifiable Update Checker** | Fetches static Ed25519-signed `latest.json` over TLS 1.2/1.3 with zero device IDs or analytics. |
| **WiX Toolset v5.0.2 MSI Release Pipeline** | Pure open-source (MS-RL) one-command release script producing per-user `VaultGuard-Setup.msi` (silent `msiexec /qn` GPO/Intune ready), Portable ZIP, Chrome/Edge Store ZIP, and `SHA256SUMS.txt`, with built-in Azure Trusted Signing hooks. |
| **Marketing Website + Legal Pages** | Static, zero-tracker dark-sapphire landing page (`index.html`), interactive vault preview, comparison matrix, pricing cards, plus store-ready `privacy.html`, `terms.html`, and `refunds.html` with strict CSP headers. |
| **Security Audits & Automated Tests** | **44 / 44 automated Unit, Cryptography, Security & E2E tests** passing (`0 warnings, 0 errors`), hardened across two full multi-track penetration test rounds (**79 findings remediated**). |

---

## Why VaultGuard Stands Out vs. Cloud-Only & Legacy Subscription Managers

| Capability | VaultGuard | Cloud-Only Managers | Legacy Subscription Managers |
| --- | :---: | :---: | :---: |
| **100% Local-First (Zero Forced Cloud)** | ✅ | ❌ | ⚠️ Legacy only |
| **Dual-Key 2SKD + Printable Emergency Kit PDF** | ✅ | ✅ | ❌ |
| **BYOS Encrypted Sync (OneDrive / NAS / S3 / R2)** | ✅ | ❌ | ❌ |
| **`Win+V` & Cloud Clipboard History Exclusion** | ✅ | ❌ | ❌ |
| **Anti-Screen-Capture Shield (`SetWindowDisplayAffinity`)** | ✅ | ❌ | ❌ |
| **Target-Verified Desktop Auto-Type (`Ctrl+Shift+Space`)** | ✅ | ❌ | ⚠️ Limited |
| **Zero-`.env` Developer CLI (`vg run`)** | ✅ | ✅ (Paid SaaS) | ❌ |
| **Offline Ed25519 Licensing (Zero Telemetry)** | ✅ | ❌ | ❌ |
| **Pricing Model** | **Free / \$49 Lifetime / \$249/yr SMB (25 seats)** | \$36/yr Personal / \$96+/user/yr Team | \$24–\$48/user/yr |

---

## Security Architecture Highlights

- **Cryptography:** Argon2id (64 MiB, 3 iterations, 4 lanes) + 135-bit Secret Key → HKDF-SHA256 → AES-256-GCM per-record authenticated encryption with AAD binding.
- **Windows OS Hardening:** `Win+V` & Cloud Clipboard exclusion, automatic clipboard auto-clear, instant RAM key zeroization on `Win+L` / Sleep, Windows Hello TPM/NGC binding, optional Anti-Screen-Capture Shield, owner-only NTFS ACLs on `%LocalAppData%\VaultGuard`, and DPAPI-scrubbed rolling encrypted snapshots.
- **Zero Open Network Ports:** Chrome/Edge extension and `vg` CLI communicate exclusively via ACL-restricted Windows Named Pipes — zero localhost HTTP servers to sniff or CSRF.
- **Zero-Knowledge Compliance:** HIBP breach auditing uses strict 5-char SHA-1 k-anonymity; Compliance PDFs never export passwords or TOTP secrets; update checks send zero identifiers.

---

## Try the Compiled Windows Release (Evaluation)

Serious buyers and evaluators can test the compiled self-contained Windows x64 installer directly:

- **Installer:** [VaultGuard-Setup-1.1.0.msi](https://github.com/HasadyaTech/vaultguard/releases/download/v1.1.0/VaultGuard-Setup-1.1.0.msi) *(per-user MSI, zero admin rights required, clean uninstall via Windows Settings)*
- **Portable ZIP:** [VaultGuard-1.1.0-win-x64-portable.zip](https://github.com/HasadyaTech/vaultguard/releases/download/v1.1.0/VaultGuard-1.1.0-win-x64-portable.zip)
- **Checksums:** [SHA256SUMS.txt](https://github.com/HasadyaTech/vaultguard/releases/download/v1.1.0/SHA256SUMS.txt)
- **MSI SHA-256:** `2c5adcd6968356a42fd232950700324775794515964f65d3261568c1eed96725`

```powershell
# Verify installer integrity before running
Get-FileHash .\VaultGuard-Setup-1.1.0.msi -Algorithm SHA256
```

Browse all downloads on the **[VaultGuard v1.1.0 Release Page](https://github.com/HasadyaTech/vaultguard/releases/tag/v1.1.0)**.

---

## 💼 Available for Acquisition

**VaultGuard** is available for **full intellectual property acquisition** from **HasadyaTech** (owned by **Raed Hasadya**).

### What the Buyer Receives Upon Closing
- Full exclusive ownership and copyright assignment of all source code (`VaultGuard.Core`, `VaultGuard.Desktop`, `VaultGuard.NativeHost`, `VaultGuard.Cli`, `VaultGuard.LicenseTool`, `VaultGuard.AdminWeb`, Chrome/Edge MV3 extension, Cloudflare Worker license server, WiX v5 installer, marketing website, and test suites).
- Clean, reproducible build & release pipeline (`build-release.ps1`), complete documentation (`INSTALL_AND_CONFIGURE.md`, `THIRD_PARTY_NOTICES.md`), and full security audit reports.
- Optional transfer of signing/extension ownership keys (or clean 1-command key rotation walkthrough during handover).
- Handover support call & smooth transfer via **Escrow.com** (or marketplace escrow).

### Ideal Acquirer
- Indie hackers, SaaS founders, or security studios looking to launch a high-margin **one-time-purchase + SMB** Windows security product without spending 6–12 months on cryptography, Win32 hardening, MV3 extensions, licensing, and MSI packaging.
- MSPs or IT security vendors wanting an owned, white-labelable zero-knowledge password & compliance tool for SMB clients.

### Contact for Acquisition & Private Repo Walkthrough (NDA)
- **Company / Owner:** HasadyaTech — **Raed Hasadya**
- **Email:** `hasadyatech@gmail.com`
- **Marketplace Listing:** `YOUR_ACQUIRE_OR_FLIPPA_URL_HERE` *(optional — link your Acquire.com / Flippa / Microns listing)*

---

<div align="center">
<sub>Copyright &copy; 2026 HasadyaTech (Raed Hasadya). All rights reserved.</sub>
</div>
