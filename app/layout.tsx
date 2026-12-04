import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import "./section-backgrounds.css";
import "./branding.css";
import "./registration-design.css";
import "./interest-form.css";
export const metadata: Metadata = {
  verification: { google: "5lmzmx3ATSQ8cdrreEdA4G536PQ-XA5gbREwiACA7ok" },
  title: "WCAM 2027 | 25th World Congress of Aesthetic Medicine | COSCON",
  description: "Join the 25th World Congress of Aesthetic Medicine, 12–14 November 2027 at Vivanta by Taj, New Delhi. Hosted by ISAM in collaboration with UIME.",
  openGraph: { title: "World Congress of Aesthetic Medicine 2027", description: "The world of aesthetic medicine. Together in New Delhi, 12–14 November 2027.", type: "website" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5JQ4Z6ZX"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
      </body>
    </html>
  );
}
