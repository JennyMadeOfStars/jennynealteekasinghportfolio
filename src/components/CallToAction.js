import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="cta" aria-label="Get in touch">
      <p>Looking For A Developer?</p>
      <Link href="/contact">Let&apos;s Chat</Link>
    </section>
  );
}
