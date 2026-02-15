import type { Metadata } from "next";
import { inter, jetbrainsMono } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "SecureCredit — Federated Credit Scoring System",
  description:
    "A privacy-preserving credit scoring system powered by Federated Learning. Research project exploring the intersection of FL and financial AI.",
  keywords: ["federated learning", "credit scoring", "privacy", "machine learning"],
};

const themeScript = `
(function(){
  var t = localStorage.getItem('theme');
  if (!t) t = 'dark';
  document.documentElement.setAttribute('data-theme', t);
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
