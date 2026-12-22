"use strict";

(function () {
  /* ========================================================================
     1. Mobile Navigation Menu
     ======================================================================== */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", function () {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ========================================================================
     2. Interactive Hero Desktop UI Mockup & Live Ticking TOTP Widget
     ======================================================================== */
  const VAULT_ITEMS = {
    aws: {
      initials: "AW",
      avatarClass: "av-amber",
      title: "AWS Production Root",
      domain: "console.aws.amazon.com",
      username: "ops@acmecorp.io",
      secret: "vG#9kP!2xQ7$mL4wR8zT",
      entropy: "128-bit · Strong",
      attachment: "aws-recovery-codes.pdf.vgblob",
      attachmentMeta: "42 KB · AES-256-GCM Encrypted",
      totpSeed: 482917
    },
    github: {
      initials: "GH",
      avatarClass: "av-blue",
      title: "GitHub Enterprise",
      domain: "github.com/acmecorp",
      username: "dev@acmecorp.io",
      secret: "kN8@tW3#fC6!pH9yB2vM",
      entropy: "132-bit · Strong",
      attachment: "id_ed25519_prod.key.vgblob",
      attachmentMeta: "4 KB · AES-256-GCM Encrypted",
      totpSeed: 739104
    },
    cloudflare: {
      initials: "CF",
      avatarClass: "av-cyan",
      title: "Cloudflare R2 & DNS",
      domain: "dash.cloudflare.com",
      username: "sec@acmecorp.io",
      secret: "r2_live_9xL4!mQ8#nZ2vK7",
      entropy: "140-bit · Strong",
      attachment: "r2-byos-policy.json.vgblob",
      attachmentMeta: "11 KB · AES-256-GCM Encrypted",
      totpSeed: 195462
    },
    bank: {
      initials: "SV",
      avatarClass: "av-emerald",
      title: "Corporate Treasury",
      domain: "treasury.mercury.com",
      username: "finance@acmecorp.io",
      secret: "Tr$7nB4!xV9@cM2qW6pL",
      entropy: "128-bit · Strong",
      attachment: "wire-auth-certificate.p12.vgblob",
      attachmentMeta: "19 KB · AES-256-GCM Encrypted",
      totpSeed: 614829
    }
  };

  let activeItemKey = "aws";
  let passwordRevealed = false;
  let toastTimer = null;

  const mockAvatar = document.getElementById("mockAvatar");
  const mockTitle = document.getElementById("mockTitle");
  const mockDomain = document.getElementById("mockDomain");
  const mockUsername = document.getElementById("mockUsername");
  const mockPassword = document.getElementById("mockPassword");
  const mockEntropy = document.getElementById("mockEntropy");
  const mockAttachment = document.getElementById("mockAttachment");
  const mockAttachmentMeta = document.getElementById("mockAttachmentMeta");
  const mockToast = document.getElementById("mockToast");
  const totpCodeEl = document.getElementById("totpCode");
  const totpSecondsEl = document.getElementById("totpSecondsText");
  const totpArcEl = document.getElementById("totpArc");

  const TOTP_CIRCUMFERENCE = 2 * Math.PI * 13; // r=13 -> ~81.68

  function showMockToast(message) {
    if (!mockToast) return;
    mockToast.textContent = message;
    mockToast.classList.add("show");
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      mockToast.classList.remove("show");
    }, 2400);
  }

  function computeDemoTotp(seed, step) {
    // Deterministic 6-digit code per item & 30s time window (demo visualization)
    const mixed = Math.abs((seed * 1103515245 + step * 12345) ^ (step * 2654435761)) % 1000000;
    const padded = String(mixed).padStart(6, "0");
    return padded.slice(0, 3) + " " + padded.slice(3);
  }

  function renderTotp() {
    if (!totpCodeEl || !totpSecondsEl || !totpArcEl) return;
    const nowSec = Math.floor(Date.now() / 1000);
    const step = Math.floor(nowSec / 30);
    const remaining = 30 - (nowSec % 30);
    const item = VAULT_ITEMS[activeItemKey] || VAULT_ITEMS.aws;

    totpCodeEl.textContent = computeDemoTotp(item.totpSeed, step);
    totpSecondsEl.textContent = remaining + "s";

    const progress = (30 - remaining) / 30;
    const offset = TOTP_CIRCUMFERENCE * progress;
    totpArcEl.setAttribute("stroke-dasharray", TOTP_CIRCUMFERENCE.toFixed(2));
    totpArcEl.setAttribute("stroke-dashoffset", offset.toFixed(2));

    if (remaining <= 5) {
      totpArcEl.classList.add("expiring");
    } else {
      totpArcEl.classList.remove("expiring");
    }
  }

  function renderVaultItem(key) {
    const item = VAULT_ITEMS[key];
    if (!item) return;

    activeItemKey = key;
    passwordRevealed = false;

    if (mockAvatar) {
      mockAvatar.textContent = item.initials;
      mockAvatar.className = "detail-avatar " + item.avatarClass;
    }
    if (mockTitle) mockTitle.textContent = item.title;
    if (mockDomain) mockDomain.textContent = item.domain;
    if (mockUsername) mockUsername.textContent = item.username;
    if (mockPassword) {
      mockPassword.textContent = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";
      mockPassword.classList.add("password-dots");
    }
    if (mockEntropy) mockEntropy.textContent = item.entropy;
    if (mockAttachment) mockAttachment.textContent = item.attachment;
    if (mockAttachmentMeta) mockAttachmentMeta.textContent = item.attachmentMeta;

    document.querySelectorAll(".vault-row").forEach(function (row) {
      const isSelected = row.getAttribute("data-vault-item") === key;
      row.classList.toggle("active", isSelected);
      row.setAttribute("aria-selected", String(isSelected));
    });

    renderTotp();
  }

  document.querySelectorAll(".vault-row").forEach(function (row) {
    row.addEventListener("click", function () {
      const key = row.getAttribute("data-vault-item");
      if (key) {
        renderVaultItem(key);
      }
    });
  });

  const togglePassBtn = document.getElementById("togglePassBtn");
  if (togglePassBtn && mockPassword) {
    togglePassBtn.addEventListener("click", function () {
      const item = VAULT_ITEMS[activeItemKey] || VAULT_ITEMS.aws;
      passwordRevealed = !passwordRevealed;
      if (passwordRevealed) {
        mockPassword.textContent = item.secret;
        mockPassword.classList.remove("password-dots");
      } else {
        mockPassword.textContent = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";
        mockPassword.classList.add("password-dots");
      }
    });
  }

  function copyTextSafely(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
    } catch (_) {
      // Ignore fallback error in restricted environments
    }
    document.body.removeChild(textarea);
  }

  const copyUserBtn = document.getElementById("copyUserBtn");
  if (copyUserBtn) {
    copyUserBtn.addEventListener("click", function () {
      showMockToast("(Interactive Preview) In Desktop: Username copied");
    });
  }

  const copyPassBtn = document.getElementById("copyPassBtn");
  if (copyPassBtn) {
    copyPassBtn.addEventListener("click", function () {
      showMockToast("(Interactive Preview) In Desktop: Password copied · Auto-clears · Win+V Excluded");
    });
  }

  const copyTotpBtn = document.getElementById("copyTotpBtn");
  if (copyTotpBtn && totpCodeEl) {
    copyTotpBtn.addEventListener("click", function () {
      showMockToast("(Interactive Preview) In Desktop: 2FA " + totpCodeEl.textContent + " copied · Win+V Excluded");
    });
  }

  const mockAutoTypeBtn = document.getElementById("mockAutoTypeBtn");
  if (mockAutoTypeBtn) {
    mockAutoTypeBtn.addEventListener("click", function () {
      const item = VAULT_ITEMS[activeItemKey] || VAULT_ITEMS.aws;
      showMockToast("Target Verified (" + item.domain + ") · Ready for Auto-Type");
    });
  }

  renderTotp();
  window.setInterval(renderTotp, 1000);

  /* ========================================================================
     3. Interactive Comparison Table Category Filter
     ======================================================================== */
  const filterButtons = document.querySelectorAll("[data-compare-filter]");
  const compareRows = document.querySelectorAll("#compareTableBody tr");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-compare-filter");

      filterButtons.forEach(function (other) {
        const isActive = other === btn;
        other.classList.toggle("active", isActive);
        other.setAttribute("aria-selected", String(isActive));
      });

      compareRows.forEach(function (row) {
        const category = row.getAttribute("data-category");
        const visible = filter === "all" || category === filter;
        row.classList.toggle("row-hidden", !visible);
      });
    });
  });

  /* ========================================================================
     4. Interactive Pricing Mode Toggle (Individuals vs SMBs & Teams)
     ======================================================================== */
  const pricingToggleBtns = document.querySelectorAll("[data-pricing-mode]");
  const pricingGrid = document.getElementById("pricingGrid");
  const savingsText = document.getElementById("savingsText");
  const smbCtaBtn = document.getElementById("smbCtaBtn");

  function applyPricingMode(mode) {
    if (!pricingGrid) return;
    pricingGrid.setAttribute("data-mode", mode);

    pricingToggleBtns.forEach(function (btn) {
      const isActive = btn.getAttribute("data-pricing-mode") === mode;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    const cards = pricingGrid.querySelectorAll(".price-card");
    cards.forEach(function (card) {
      const tier = card.getAttribute("data-tier");
      if (mode === "smb") {
        card.classList.toggle("featured", tier === "smb");
        card.classList.toggle("dimmed", tier !== "smb");
      } else {
        card.classList.toggle("featured", tier === "pro");
        card.classList.toggle("dimmed", tier === "smb");
      }
    });

    if (smbCtaBtn) {
      smbCtaBtn.classList.toggle("btn-primary", mode === "smb");
      smbCtaBtn.classList.toggle("btn-secondary", mode !== "smb");
    }

    if (savingsText) {
      savingsText.replaceChildren();
      const addText = function (t) { savingsText.appendChild(document.createTextNode(t)); };
      const addStrong = function (t) {
        const s = document.createElement("strong");
        s.textContent = t;
        savingsText.appendChild(s);
      };
      if (mode === "smb") {
        addText("The ");
        addStrong("SMB Team Edition");
        addText(" (multi-seat offline Ed25519 licensing + Compliance PDFs) is in Early Access — contact ");
        addStrong("hasadyatech@gmail.com");
        addText(" for team pilots or acquisition inquiries.");
      } else {
        addStrong("Free Personal Edition");
        addText(" is available today at no cost. Pro & SMB offline Ed25519 editions are coming soon — email ");
        addStrong("hasadyatech@gmail.com");
        addText(" for early access.");
      }
    }
  }

  pricingToggleBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const mode = btn.getAttribute("data-pricing-mode") || "individual";
      applyPricingMode(mode);
    });
  });

  /* ========================================================================
     5. Interactive FAQ Accordion
     ======================================================================== */
  const faqButtons = document.querySelectorAll(".faq-q");

  faqButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.contains("open");

      item.classList.toggle("open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  /* ========================================================================
     6. SHA-256 Verification Copy Button
     ======================================================================== */
  const copyShaBtn = document.getElementById("copyShaBtn");
  const copyShaLabel = document.getElementById("copyShaLabel");
  const VERIFY_CMD = "Get-FileHash .\\VaultGuard-Setup-1.1.0.msi -Algorithm SHA256";

  if (copyShaBtn && copyShaLabel) {
    copyShaBtn.addEventListener("click", function () {
      copyTextSafely(VERIFY_CMD);
      const original = copyShaLabel.textContent;
      copyShaLabel.textContent = "Copied PowerShell Command!";
      window.setTimeout(function () {
        copyShaLabel.textContent = original;
      }, 2200);
    });
  }

  /* ========================================================================
     7. Download & Licensing Modal Feedback
     ======================================================================== */
  const DOWNLOAD_CATALOG = {
    installer: {
      kicker: "WINDOWS 10 & 11 (X64) · FREE PERSONAL INCLUDED",
      title: "VaultGuard Windows Installer MSI (v1.1.0)",
      desc: "Self-contained WiX Toolset MSI with VaultGuard Desktop, Chrome/Edge Native Messaging host auto-setup, and the vg developer CLI. Zero account required.",
      filename: "VaultGuard-Setup-1.1.0.msi",
      filesize: "136.7 MB",
      downloadUrl: "https://github.com/HasadyaTech/vaultguard/releases/download/v1.1.0/VaultGuard-Setup-1.1.0.msi",
      downloadLabel: "Download MSI (136.7 MB)",
      hash: "2c5adcd6968356a42fd232950700324775794515964f65d3261568c1eed96725",
      verifyCmd: "Get-FileHash .\\VaultGuard-Setup-1.1.0.msi -Algorithm SHA256",
      steps: [
        "Run VaultGuard-Setup-1.1.0.msi — installs per-user with zero admin rights required.",
        "Print or save your offline Paper Emergency Kit PDF during first-run setup.",
        "Import your 1Password, RoboForm, Bitwarden, or Chrome/Edge CSV in 30 seconds."
      ]
    },
    portable: {
      kicker: "AIR-GAPPED & ZERO-INSTALL · WINDOWS X64",
      title: "VaultGuard Portable ZIP (v1.1.0)",
      desc: "Self-contained archive with VaultGuard.exe, VaultGuard.NativeHost.exe, vg.exe, Chrome/Edge MV3 extension, and register-browser-host.ps1.",
      filename: "VaultGuard-1.1.0-win-x64-portable.zip",
      filesize: "167.2 MB",
      downloadUrl: "https://github.com/HasadyaTech/vaultguard/releases/download/v1.1.0/VaultGuard-1.1.0-win-x64-portable.zip",
      downloadLabel: "Download Portable ZIP (167.2 MB)",
      hash: "c37d6f29cfc2fc3e21f985e90c51d87545604dbd9680c4623e9c3f84de56052b",
      verifyCmd: "Get-FileHash .\\VaultGuard-1.1.0-win-x64-portable.zip -Algorithm SHA256",
      steps: [
        "Verify the ZIP SHA-256 hash using PowerShell before extracting.",
        "Extract to any local folder and launch VaultGuard.exe (vault DB lives in owner-only %LocalAppData%\\VaultGuard).",
        "Optionally run .\\register-browser-host.ps1 to wire Chrome & Edge autofill."
      ]
    },
    extension: {
      kicker: "CHROME & EDGE · MANIFEST V3",
      title: "VaultGuard Browser Extension (MV3 v1.1.0)",
      desc: "Closed Shadow DOM autofill with strict eTLD+1 phishing protection and OS Native Messaging IPC (zero open TCP ports).",
      filename: "VaultGuard-Extension-1.1.0-store.zip",
      filesize: "53 KB",
      downloadUrl: "https://github.com/HasadyaTech/vaultguard/releases/download/v1.1.0/VaultGuard-Extension-1.1.0-store.zip",
      downloadLabel: "Download Extension ZIP (53 KB)",
      hash: "92eb1d3181ec1af74e7b7e766a8e2a0b2c96a6d0245d59420e61941af76fafc0",
      verifyCmd: "Get-FileHash .\\VaultGuard-Extension-1.1.0-store.zip -Algorithm SHA256",
      steps: [
        "Install VaultGuard Desktop (registers Native Messaging Host for Chrome Web Store ID ppjcljfpglhepifkjojjloilfnlgbmcg automatically).",
        "Load extensions/chrome-edge in Chrome or Edge (or install from Store once published).",
        "Open any HTTPS login page — VaultGuard matches domains locally over the authenticated Named Pipe."
      ]
    },
    pro: {
      kicker: "PRO PERSONAL EDITION · COMING SOON (EARLY ACCESS)",
      title: "Pro Personal Edition — Early Access",
      desc: "Start with Free Personal Edition today. Paid Pro offline Ed25519 licenses are not yet on sale — email hasadyatech@gmail.com to join Early Access or inquire about licensing.",
      filename: "VaultGuard-Setup-1.1.0.msi (Free Personal Included)",
      filesize: "136.7 MB",
      downloadUrl: "https://github.com/HasadyaTech/vaultguard/releases/download/v1.1.0/VaultGuard-Setup-1.1.0.msi",
      downloadLabel: "Download Free Personal MSI",
      hash: "2c5adcd6968356a42fd232950700324775794515964f65d3261568c1eed96725",
      verifyCmd: "Get-FileHash .\\VaultGuard-Setup-1.1.0.msi -Algorithm SHA256",
      steps: [
        "Download and test VaultGuard Free Personal Edition locally on Windows today.",
        "Email hasadyatech@gmail.com to request notification when Pro Personal opens.",
        "When available, Pro unlocks offline with a signed Ed25519 VG1.* key (zero telemetry)."
      ]
    },
    smb: {
      kicker: "SMB TEAM EDITION · COMING SOON (EARLY ACCESS)",
      title: "SMB Team Edition — Early Access",
      desc: "Designed for Windows IT teams with silent MSI deployment, Team BYOS/S3/R2 sync, and Watchtower Compliance PDF reports. Not yet on sale — email hasadyatech@gmail.com for early access or inquiries.",
      filename: "VaultGuard-Setup-1.1.0.msi (Evaluation Build)",
      filesize: "136.7 MB",
      downloadUrl: "https://github.com/HasadyaTech/vaultguard/releases/download/v1.1.0/VaultGuard-Setup-1.1.0.msi",
      downloadLabel: "Download Evaluation MSI",
      hash: "2c5adcd6968356a42fd232950700324775794515964f65d3261568c1eed96725",
      verifyCmd: "msiexec /i VaultGuard-Setup-1.1.0.msi /qn",
      steps: [
        "Evaluate VaultGuard Desktop and silent MSI packaging locally.",
        "Email hasadyatech@gmail.com for SMB Early Access or commercial licensing inquiries.",
        "Offline Ed25519 seat keys require zero cloud SaaS tracking."
      ]
    }
  };

  const modalBackdrop = document.getElementById("downloadModal");
  const modalKicker = document.getElementById("modalKicker");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalFilename = document.getElementById("modalFilename");
  const modalFilesize = document.getElementById("modalFilesize");
  const modalHash = document.getElementById("modalHash");
  const modalSteps = document.getElementById("modalSteps");
  const modalDownloadLink = document.getElementById("modalDownloadLink");
  const modalCopyHashBtn = document.getElementById("modalCopyHashBtn");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalDoneBtn = document.getElementById("modalDoneBtn");

  let activeModalVerifyCmd = VERIFY_CMD;

  function openDownloadModal(key) {
    const pkg = DOWNLOAD_CATALOG[key] || DOWNLOAD_CATALOG.installer;
    if (!modalBackdrop) return;

    activeModalVerifyCmd = pkg.verifyCmd;
    if (modalKicker) modalKicker.textContent = pkg.kicker;
    if (modalTitle) modalTitle.textContent = pkg.title;
    if (modalDesc) modalDesc.textContent = pkg.desc;
    if (modalFilename) modalFilename.textContent = pkg.filename;
    if (modalFilesize) modalFilesize.textContent = pkg.filesize;
    if (modalHash) modalHash.textContent = pkg.hash;
    if (modalDownloadLink && pkg.downloadUrl) {
      modalDownloadLink.setAttribute("href", pkg.downloadUrl);
      modalDownloadLink.textContent = pkg.downloadLabel || "Download Now";
    }

    if (modalSteps) {
      modalSteps.replaceChildren();
      pkg.steps.forEach(function (stepText) {
        const li = document.createElement("li");
        li.textContent = stepText;
        modalSteps.appendChild(li);
      });
    }

    if (modalCopyHashBtn) {
      modalCopyHashBtn.textContent = "Copy PowerShell Verify Cmd";
    }

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeDownloadModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-download-trigger]").forEach(function (trigger) {
    trigger.addEventListener("click", function (event) {
      event.preventDefault();
      const pkgKey = trigger.getAttribute("data-download-trigger") || "installer";
      openDownloadModal(pkgKey);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeDownloadModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener("click", closeDownloadModal);

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", function (event) {
      if (event.target === modalBackdrop) {
        closeDownloadModal();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) {
      closeDownloadModal();
    }
  });

  if (modalCopyHashBtn) {
    modalCopyHashBtn.addEventListener("click", function () {
      copyTextSafely(activeModalVerifyCmd);
      modalCopyHashBtn.textContent = "Copied Verification Command!";
      window.setTimeout(function () {
        modalCopyHashBtn.textContent = "Copy PowerShell Verify Cmd";
      }, 2200);
    });
  }

  /* ========================================================================
     8. Smooth Anchor Scroll with Sticky Header Offset
     ======================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    if (anchor.hasAttribute("data-download-trigger")) return;
    anchor.addEventListener("click", function (event) {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#" || targetId.charAt(0) !== "#") return;
      const target = document.getElementById(targetId.slice(1));
      if (!target) return;

      event.preventDefault();
      const headerOffset = 78;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    });
  });
})();
