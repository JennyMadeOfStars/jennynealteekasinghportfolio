import Link from "next/link";

export default function ProjectCard({ project, headingLevel = "h3", imageHeight }) {
  const Heading = headingLevel;
  const style = imageHeight ? { "--img-h": `${imageHeight}px` } : undefined;
  const body = (
    <>
      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.image} alt={project.alt} loading="lazy" />
      ) : (
        <div className="project-card__placeholder">[CASE STUDY IMAGE]</div>
      )}
      <div className="project-card__body">
        <Heading className="card-title">{project.title}</Heading>
        <p className="tags">{project.tags}</p>
        <p className="muted">{project.summary}</p>
      </div>
    </>
  );

  if (!project.href) {
    return <div className="project-card" style={style}>{body}</div>;
  }
  const external = project.href.startsWith("http");
  // return external ? (
  //   <a className="project-card" style={style} href={project.href}>
  //     {body}
  //   </a>
  // ) : (
  //   <Link className="project-card" style={style} href={project.href}>
  //     {body}
  //   </Link>
  // );
  return (
    <div className="project-card" style={style}>
      {body}
    </div>
  );
}
