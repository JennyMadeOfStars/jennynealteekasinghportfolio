import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

// Layout for every public page. The (site) folder is a route group,
// so it doesn't appear in URLs: (site)/work/page.js is still /work/.
export default function SiteLayout({ children }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
