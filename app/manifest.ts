import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Koglesh R. Murugan — Law & Technology",
    short_name: "Koglesh",
    description:
      "Student profile and technical portfolio documenting an intended path into law, with interests in criminal justice, digital evidence and technology.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0b0c",
    theme_color: "#0b0b0c",
    icons: [
      {
        src: "/favicon.ico",
        type: "image/x-icon",
      },
    ],
  };
}
