const allowedHosts = [
  "chatgpt.com",
  "gemini.google.com",
  "grok.com",
  "claude.ai",
  "x.com",
  "twitter.com"
];

const currentHost = window.location.hostname;

const isAllowed = allowedHosts.some(
  host => currentHost === host || currentHost.endsWith("." + host)
);

if (isAllowed) {
  const style = document.createElement("style");

  style.textContent = `
    strong {
      color: #ff8c00 !important;
    }

    b {
      color: #ff8c00 !important;
    }

    h1 {
      color: #ffe29a !important;
    }

    h2 {
      color: #ffd166 !important;
    }

    h3 {
      color: #ffc34d !important;
    }

    h4 {
      color: #ffb02e !important;
    }

    h5 {
      color: #ff9f1c !important;
    }

    h6 {
      color: #f77f00 !important;
    }
  `;

  document.head.appendChild(style);
}