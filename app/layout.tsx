import type { Metadata } from "next";
import "./globals.css";
import "./section-backgrounds.css";
import "./branding.css";
import "./registration-design.css";
import "./interest-form.css";
export const metadata: Metadata = {
  title: "WCAM 2027 | 25th World Congress of Aesthetic Medicine | COSCON",
  description: "Join the 25th World Congress of Aesthetic Medicine, 12–14 November 2027 at Vivanta by Taj, New Delhi. Hosted by ISAM in collaboration with UIME.",
  openGraph: { title: "World Congress of Aesthetic Medicine 2027", description: "The world of aesthetic medicine. Together in New Delhi, 12–14 November 2027.", type: "website" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
