"use client";

import { useState } from "react";
import { email } from "@/data/site";

// The site is a static export, so there is no server to post to yet.
// For now the form opens the visitor's email app with everything filled in.
// To send without email, point the form at a form service or a Cloudflare
// Worker and replace handleSubmit.
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `Website inquiry: ${f.get("type")}`;
    const body = [
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      `What I need: ${f.get("type")}`,
      `Budget: ${f.get("budget")}`,
      `Current website: ${f.get("site") || "none"}`,
      "",
      f.get("message"),
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="thanks">
        <p className="thanks__title">Thank you!</p>
        <p className="muted muted--lg">
          Your email app should open with your message ready to send. If it
          didn&apos;t, write to me at <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form__row">
        <div>
          <label htmlFor="c-name">Name</label>
          <input id="c-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div>
          <label htmlFor="c-email">Email</label>
          <input id="c-email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>
      <div className="form__row">
        <div>
          <label htmlFor="c-type">What do you need?</label>
          <select id="c-type" name="type">
            <option>A new website</option>
            <option>Changes to my current site</option>
            <option>CMS work or a migration</option>
            <option>Upgrades, hosting or security</option>
            <option>Something else</option>
          </select>
        </div>
        <div>
          <label htmlFor="c-budget">Budget</label>
          <select id="c-budget" name="budget">
            <option>[RANGE 1]</option>
            <option>[RANGE 2]</option>
            <option>[RANGE 3]</option>
            <option>Not sure yet</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="c-site">Current website (optional)</label>
        <input id="c-site" name="site" type="url" placeholder="https://" />
      </div>
      <div>
        <label htmlFor="c-msg">Tell me about it</label>
        <textarea id="c-msg" name="message" rows={6} required />
      </div>
      <div>
        <button type="submit" className="btn btn--plum">
          Send message
        </button>
      </div>
    </form>
  );
}
