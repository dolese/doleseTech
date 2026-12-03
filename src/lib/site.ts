/** The site's public address. Override per environment with SITE_URL. */
export const SITE_URL = (process.env.SITE_URL?.trim() || "https://dolese.tech").replace(/\/$/, "");

export const SITE_NAME = "Dolese Tech";

export const SITE_DESCRIPTION =
  "Dolese Tech builds websites, AI assistants, mobile-money payments and management systems for businesses, schools and organizations in Tanzania.";
