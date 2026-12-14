export const SITE_NAME = "SK Jewellers";
export const SITE_LEGAL_NAME = "SK Jewellers (Sarju Prasad Kamlesh Chandra)";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }
  return "https://skjewellers.com";
}
