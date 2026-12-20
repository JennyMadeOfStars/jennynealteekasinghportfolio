import PageHero from "@/components/PageHero";
import { email, social } from "@/data/site";
import ContactForm from "./ContactForm";

export const metadata = {
  title: "Contact",
  description:
    "Tell Jenny Neal-Teekasingh about your website project: a new build, a fix, a CMS migration or an upgrade.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Let's chat,"
        title="Tell me about"
        accent="your project."
        lede="Whether it's a brand-new build, a fix, or an upgrade you've been putting off, send me a note, let's talk about it."
      />
      <div className="container">
        <section className="contact">
          <div className="contact__form">
            <ContactForm />
          </div>
          <aside className="contact__aside">
            <div className="card">
              <h2 className="card-title">Email me directly</h2>
              <p style={{ margin: 0 }}>
                <a href={`mailto:${email}`} style={{ fontWeight: 600 }}>
                  {email}
                </a>
              </p>
            </div>
            <div className="card">
              <h2 className="card-title">Find me online</h2>
              <p style={{ margin: "0 0 6px" }}>
                <a href={social.github} style={{ fontWeight: 600 }}>GitHub</a>
              </p>
              <p style={{ margin: 0 }}>
                <a href={social.linkedin} style={{ fontWeight: 600 }}>LinkedIn</a>
              </p>
            </div>
            {/* <div className="availability">
              <p>AVAILABILITY</p>
              <p>Booking projects for [MONTH]</p>
            </div> */}
          </aside>
        </section>
      </div>
    </>
  );
}
