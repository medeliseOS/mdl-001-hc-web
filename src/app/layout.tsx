import type { Metadata } from "next";
import "./globals.css";

/* ═══════════════════════════════════════════════════════════════════════════
 * Root Layout — Pass-through
 *
 * In Next.js App Router with next-intl, the <html> and <body> tags live in
 * [locale]/layout.tsx so we can dynamically inject `lang={locale}`.
 *
 * This root layout is a pure pass-through:
 *   • Imports globals.css (font-face declarations, design tokens)
 *   • Exports metadataBase (required at root level)
 *   • Delegates everything else to [locale]/layout.tsx
 * ═══════════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  metadataBase: new URL('https://www.medelise.com'),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
