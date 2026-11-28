import { base } from "$app/paths";
import type { Reroute } from "@sveltejs/kit";

// WebOS serves the static entry by its exact filename.
export const reroute: Reroute = ({ url }) => {
  if (url.pathname === base + "/index.html") return base + "/";
};
