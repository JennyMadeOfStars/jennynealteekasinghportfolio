import {
  Cormorant_Garamond,
  Figtree,
  Fraunces,
  Moon_Dance,
} from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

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
  openGraph: {
    type: "website",
    siteName: "Jenny Neal-Teekasingh",
    images: ["/assets/images/jenny-neal-teekasingh.jpg"],
  },
  icons: { icon: "/favicon.ico" },
};

export const viewport = {
  themeColor: "#130a1d",
};

// Runs before paint so a saved sun/moon choice doesn't flash.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='sun'||t==='moon')document.documentElement.dataset.theme=t}catch(e){}`;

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
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
