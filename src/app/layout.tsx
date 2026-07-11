import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { PaletteProvider } from "@/components/layout/PaletteProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cachewithme.in"),
  title: {
    default: "Abhishek — Let's Cache In..",
    template: "%s | cachewithme.in",
  },
  description:
    "Backend engineer building AI-powered systems that scale and ship. 6 years turning complex requirements into production-ready backends.",
  openGraph: {
    title: "Abhishek — Let's Cache In..",
    description:
      "Backend engineer building AI-powered systems that scale and ship.",
    url: "https://cachewithme.in",
    siteName: "cachewithme.in",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/og", width: 1200, height: 630, alt: "cachewithme.in" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@cacheWithMe",
    creator: "@cacheWithMe",
  },
  robots: { index: true, follow: true },
};

// Runs before React hydration to avoid flash of wrong palette
const paletteScript = `
(function(){
  try {
    var p = localStorage.getItem('cwm-palette');
    var valid = ['blueprint','emerald','amber','violet'];
    if (p && p !== 'blueprint' && valid.indexOf(p) !== -1) {
      document.documentElement.classList.add('theme-' + p);
    }
  } catch(e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Must run before paint to prevent palette flash */}
        <script dangerouslySetInnerHTML={{ __html: paletteScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <PaletteProvider>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </PaletteProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
