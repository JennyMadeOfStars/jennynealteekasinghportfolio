import {
  Cormorant_Garamond,
  Figtree,
  Fraunces,
  Moon_Dance,
} from "next/font/google";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});
const moonDance = Moon_Dance({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-moon-dance",
});

export const metadata = {
  metadataBase: new URL("https://jennynt.com"),
  title: {
    default: "Jenny Neal-Teekasingh | Front-end, CMS, Node.js & DevOps",
    template: "%s | Jenny Neal-Teekasingh",
  },
  description:
    "Jenny Neal-Teekasingh designs and builds websites: React and Next.js front ends, Sitecore, Contentful, Drupal and WordPress, Node.js back ends, and the DevOps that keeps them running.",
  // The preview card when a link is shared (Slack, iMessage, Facebook, LinkedIn).
  // Image URLs become https://jennynt.com/..., so previews show once the domain points at Cloudflare.
  openGraph: {
    type: "website",
    siteName: "Jenny Neal-Teekasingh",
    url: "/",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Jenny Neal-Teekasingh, front-end, CMS, Node.js and DevOps developer" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.ico" },
};

export const viewport = {
  themeColor: "#130a1d",
};

// Runs before paint so a saved sun/moon choice doesn't flash.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='sun'||t==='moon')document.documentElement.dataset.theme=t}catch(e){}`;

// Root layout shared by the public site and the Keystatic admin (Step 2).
// It holds only <html>, <body>, fonts, metadata and the theme script.
// The site's header, footer and styles live in (site)/layout.js so the
// admin doesn't inherit them.
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="moon"
      suppressHydrationWarning
      className={`${figtree.variable} ${cormorant.variable} ${fraunces.variable} ${moonDance.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
