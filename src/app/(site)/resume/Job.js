"use client";

import { useId, useState } from "react";

const asList = (d) => (Array.isArray(d) ? d : d ? [d] : []);

export default function Job({ job }) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const clients = job.contributingClientList || [];
  const name = job.companyUrl ? (
    <a href={job.companyUrl} style={{ textDecoration: "none" }}>
      {job.companyName}
    </a>
  ) : (
    job.companyName
  );

  return (
    <article className="job">
      <p className="job__dates">
        {job.startingDate} – {job.endingDate}
      </p>
      <div className="job__body">
        <h3 className="card-title">{name}</h3>
        <p className="job__title">{job.jobTitle}</p>
        {asList(job.description).map((d, i) => (
          <p key={i} className="muted job__desc">
            {d}
          </p>
        ))}
        {job.techs?.length > 0 && (
          <p className="job__techs">{job.techs.join(" · ")}</p>
        )}
        {clients.length > 0 && (
          <>
            <button
              type="button"
              className="job__toggle"
              aria-expanded={open}
              aria-controls={listId}
              onClick={() => setOpen(!open)}
            >
              {open ? "Hide client list" : "Show client list"}
            </button>
            <ul id={listId} className="job__clients" hidden={!open}>
              {clients.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </article>
  );
}
