import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./(site)/globals.css";

export const metadata = { title: "Page not found" };

// Unknown URLs render inside the root layout only, not (site)/layout.js,
// so this page brings its own header, footer and styles.
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main">
        <div className="container">
          <section className="section section--first section--last">
            <h1 className="section-title">Page not found</h1>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
