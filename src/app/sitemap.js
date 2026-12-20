export const dynamic = "force-static";

const routes = ["", "/services", "/work", "/work/heart-travel", "/resume"]; // , "/contact"];

export default function sitemap() {
  return routes.map((r) => ({ url: `https://jennynt.com${r}` }));
}
