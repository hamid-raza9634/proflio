export default function robots() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://hamid-raza-portfolio.vercel.app";
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${base}/sitemap.xml` };
}
