import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mind Mark International",
    short_name: "Mind Mark",
    description: "International business solutions connecting Africa, Europe and the Americas.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f4d2e",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
