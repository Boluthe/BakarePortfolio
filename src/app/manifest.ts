import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tioluwani Bakare — Full Stack Engineer Portfolio",
    short_name: "Bakare Portfolio",
    description:
      "Portfolio of Tioluwani Bakare: full stack engineer, IT consultant and motion designer.",
    start_url: "/",
    display: "standalone",
    background_color: "#0e1230",
    theme_color: "#0e1230",
    icons: [
      { src: "/favicon-256.png", sizes: "256x256", type: "image/png" },
      { src: "/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
