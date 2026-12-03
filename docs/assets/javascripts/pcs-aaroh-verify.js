(() => {
  const CERTIFICATES = {
    "PCSA-2026-WD-PY815": {
      id: "PCSA-2026-WD-PY815",
      status: "Verified Authentic",
      name: "Priyanka Yadav",
      role: "Web Developer (Internship)",
      duration: "1.5 Months",
      period: "1 July 2026 – 15 August 2026",
      issueDate: "3 December 2026",
      issuer: "PCS AAROH",
      signatory: "Nitish Pratap — Founder, PCS AAROH",
      location: "Noida, Uttar Pradesh, India",
      email: "admin@pcsaaroh.in",
      portal: "https://nitishpratap.github.io/UP-PCS/",
      scope:
        "Frontend engineering, responsive UI layout structuring, navigation usability, and static web deployment for the PCS AAROH digital study library.",
    },
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderVerifiedCard(record) {
    return `
      <div class="pa-status-banner pa-status-banner--valid" role="status">
        <svg class="pa-status-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2m-1.2 14.2-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4z"/>
        </svg>
        <div>
          <strong>Verified Authentic Credential</strong>
          <span>Official record confirmed in the PCS AAROH Credential Registry.</span>
        </div>
      </div>
      <article class="pa-record-card" aria-label="Verified Internship Certificate Details">
        <header class="pa-record-header">
          <div>
            <p class="pa-record-eyebrow">Credential ID: <code>${escapeHtml(record.id)}</code></p>
            <h3 class="pa-record-name">${escapeHtml(record.name)}</h3>
          </div>
          <span class="pa-record-badge">${escapeHtml(record.status)}</span>
        </header>
        <dl class="pa-record-grid">
          <div>
            <dt>Internship Role</dt>
            <dd>${escapeHtml(record.role)}</dd>
          </div>
          <div>
            <dt>Tenure &amp; Duration</dt>
            <dd>${escapeHtml(record.duration)} (${escapeHtml(record.period)})</dd>
          </div>
          <div>
            <dt>Issuing Organization</dt>
            <dd>${escapeHtml(record.issuer)} · ${escapeHtml(record.location)}</dd>
          </div>
          <div>
            <dt>Authorized Signatory</dt>
            <dd>${escapeHtml(record.signatory)}</dd>
          </div>
          <div>
            <dt>Date of Issue</dt>
            <dd>${escapeHtml(record.issueDate)}</dd>
          </div>
          <div>
            <dt>Verification Desk</dt>
            <dd><a href="mailto:${escapeHtml(record.email)}">${escapeHtml(record.email)}</a></dd>
          </div>
        </dl>
        <div class="pa-record-scope">
          <strong>Verified Scope of Work:</strong>
          <p>${escapeHtml(record.scope)}</p>
        </div>
      </article>
    `;
  }

  function renderNotFound(queryId) {
    return `
      <div class="pa-status-banner pa-status-banner--invalid" role="status">
        <svg class="pa-status-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2m1 15h-2v-2h2zm0-4h-2V7h2z"/>
        </svg>
        <div>
          <strong>No Matching Credential Found</strong>
          <span>No record matches ID <code>${escapeHtml(queryId)}</code>. Please check for typos (e.g., <code>PCSA-2026-WD-PY815</code>) or contact <a href="mailto:admin@pcsaaroh.in">admin@pcsaaroh.in</a>.</span>
        </div>
      </div>
    `;
  }

  function lookupCertificate(rawId, { updateUrl = true, scrollIntoView = false } = {}) {
    const input = document.getElementById("pa-cert-input");
    const resultEl = document.getElementById("pa-verify-result");
    if (!input || !resultEl) return;

    const normalized = (rawId || "").trim().toUpperCase();
    input.value = normalized;

    if (!normalized) {
      resultEl.innerHTML = "";
      return;
    }

    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set("cert", normalized);
      window.history.replaceState({}, "", url.toString());
    }

    const record = CERTIFICATES[normalized];
    resultEl.innerHTML = record ? renderVerifiedCard(record) : renderNotFound(normalized);

    if (scrollIntoView) {
      resultEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function initPcsAarohPage() {
    const form = document.getElementById("pa-verify-form");
    const input = document.getElementById("pa-cert-input");
    const resultEl = document.getElementById("pa-verify-result");
    if (!form || !input || !resultEl) return;

    if (!form.dataset.paBound) {
      form.dataset.paBound = "1";
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        lookupCertificate(input.value, { updateUrl: true });
      });

      document.querySelectorAll("[data-pa-cert-trigger]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetId = btn.getAttribute("data-pa-cert-trigger") || "";
          lookupCertificate(targetId, { updateUrl: true, scrollIntoView: true });
        });
      });
    }

    const params = new URLSearchParams(window.location.search);
    const queryCert = params.get("cert") || params.get("id");
    if (queryCert) {
      lookupCertificate(queryCert, { updateUrl: false, scrollIntoView: true });
    } else if (!resultEl.innerHTML.trim()) {
      // Show official featured verified record cleanly so visitors immediately see authenticity
      lookupCertificate("PCSA-2026-WD-PY815", { updateUrl: false });
    }
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(initPcsAarohPage);
  } else {
    document.addEventListener("DOMContentLoaded", initPcsAarohPage);
  }
})();
