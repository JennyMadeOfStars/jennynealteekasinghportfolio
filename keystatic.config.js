import { config, collection, fields } from "@keystatic/core";

// Keystatic in local mode: the admin runs only under `npm run dev` at
// http://localhost:3000/keystatic and saves content as files in this repo.
// You commit and push those files, and Cloudflare rebuilds the site.
export default config({
  storage: { kind: "local" },
  collections: {
    // Mirrors the fields in src/data/projects.js so the Work page can
    // switch over to reading from here later.
    projects: collection({
      label: "Projects",
      slugField: "title",
      path: "content/projects/*",
      format: "yaml",
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        link: fields.url({ label: "Live site URL" }),
        image: fields.image({
          label: "Screenshot",
          directory: "public/assets/images/projects",
          publicPath: "/assets/images/projects/",
        }),
        description: fields.text({ label: "Description", multiline: true }),
        tech: fields.array(fields.text({ label: "Technology" }), {
          label: "Tech used",
          itemLabel: (props) => props.value,
        }),
      },
    }),
  },
});
