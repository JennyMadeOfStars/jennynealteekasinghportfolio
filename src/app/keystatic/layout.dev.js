import KeystaticApp from "./keystatic";

// Dev only: the .dev.js extension keeps this out of the static build.
// No <html> or <body> here, because the root layout (app/layout.js) has them.
export default function KeystaticLayout() {
  return <KeystaticApp />;
}
