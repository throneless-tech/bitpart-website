export const dashboardUrlFor = (hostname, protocol = "https:") => {
  if (!hostname || hostname === "localhost" || /^[\d.]+$/.test(hostname)) {
    return "http://localhost:3000";
  }

  const host = hostname.replace(/^www\./, "");

  return `${protocol}//dashboard.${host}`;
};

export const dashboardUrl = () => {
  if (typeof window === "undefined") {
    return "";
  }

  const configured = window.BITPART_CONFIG?.dashboardUrl;

  if (configured) {
    return configured.replace(/\/+$/, "");
  }

  return dashboardUrlFor(window.location.hostname, window.location.protocol);
};
