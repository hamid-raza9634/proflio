import "./globals.css";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://hamid-raza-portfolio.vercel.app"),
  title: "Hamid Raza | Full-Stack Developer",
  description: "Portfolio of Hamid Raza — building modern, responsive and functional digital experiences.",
  openGraph: { title: "Hamid Raza | Full-Stack Developer", description: "Explore selected projects, skills and ways to connect.", type: "website" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
