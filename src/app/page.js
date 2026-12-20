import Link from "next/link";
import CallToAction from "@/components/CallToAction";
import ProjectCard from "@/components/ProjectCard";
import { heroSkills, services, workProjects } from "@/data/site";

export default function Home() {
  const featured = workProjects.filter((p) => p.image);

  return (
    <>
      <section className="hero hero--home">
        <div className="wide hero__inner">
          <div className="hero__text">
            <p className="kicker">Hey there,</p>
            <h1>
              Need a website? <em>I&apos;ve got you.</em>
            </h1>
            <p className="hero__lede">
              I&apos;m a front-end engineer who also handles the back end, the
              CMS and the server. I&apos;ve been designing and building for the
              web since 2007.
            </p>
            <ul className="pills" aria-label="Skills">
              {heroSkills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="actions">
              <Link className="btn btn--white" href="/work">
                See my work
              </Link>
              {/* <Link className="btn btn--outline" href="/contact">
                Start a project
              </Link> */}
            </div>
          </div>
          <div className="hero__photo">
            <div className="gradient-frame gradient-frame--portrait">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/images/jenny-neal-teekasingh.jpg"
                alt="Jenny Neal-Teekasingh"
                width="320"
                height="420"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container container--home">
        <section id="services" className="section" style={{ paddingTop: 72 }}>
          <h2 className="section-title">Services</h2>
          <div className="grid" style={{ "--min": "200px" }}>
            {services.map((s) => (
              <div className="card" key={s.name}>
                <h3 className="card-title">{s.name}</h3>
                <p className="tags" style={{ marginBottom: 12 }}>
                  {s.stack}
                </p>
                <p className="muted">{s.short}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="section">
          <h2 className="section-title">Selected Work</h2>
          <div className="grid" style={{ "--min": "260px" }}>
            {featured.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </section>

        <section id="about" className="section" style={{ paddingBottom: 64 }}>
          <h2 className="section-title" style={{ marginBottom: 28 }}>
            About Me
          </h2>
          <div className="about">
            <div className="line-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/images/jenny-neal-teekasingh.jpg"
                alt=""
                width="220"
                height="280"
                loading="lazy"
              />
            </div>
            <div className="about__text">
              <p className="about__quote">
                Art school trained, writing code since 2007.
              </p>
              <p className="body">
                I&apos;ve been a Senior Engineer at Razorfish and a Senior
                Technologist at PLAN.NET Americas. Today I&apos;m migrating
                enterprise content into Sitecore and running DevOps for a fleet
                of 66 WordPress and Drupal sites.
              </p>
              <p className="body" style={{ marginBottom: 0 }}>
                Certified in web accessibility through Deque University.
              </p>
            </div>
          </div>
        </section>

        {/* <CallToAction /> */}
      </div>
    </>
  );
}
