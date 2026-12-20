import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero
      kicker="Oops,"
      title="This page"
      accent="wandered off."
      lede="The page you're looking for isn't here. Try the home page or my work instead."
    >
      <Link className="btn btn--white" href="/">
        Go home
      </Link>
      <Link className="btn btn--outline" href="/work">
        See my work
      </Link>
    </PageHero>
  );
}
