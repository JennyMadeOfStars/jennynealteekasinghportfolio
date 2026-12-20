import Link from "next/link";
import { navLinks, social } from "@/data/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wide site-footer__inner">
        <div className="site-footer__col">
          <div className="site-footer__social">
            <a href={social.github}>GitHub</a>
            <a href={social.linkedin}>LinkedIn</a>
          </div>
          <span>© {new Date().getFullYear()} Jennifer Neal-Teekasingh</span>
          <span>
            Designed / Developed by <Link href="/">Jenny Neal-Teekasingh</Link>
          </span>
        </div>
        <nav aria-label="Footer" className="site-footer__col site-footer__col--right">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
