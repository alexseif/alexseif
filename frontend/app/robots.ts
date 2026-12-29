import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/private/",
      },
      {
        userAgent: "GPTBot",
        allow: "/",
        disallow: "/private/",
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: "/private/",
      },
      {
        userAgent: "ChatGPT-User",
        allow: "/",
        disallow: "/private/",
      },
      {
        userAgent: "ClaudeBot",
        allow: "/",
        disallow: "/private/",
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
        disallow: "/private/",
      },
      {
        userAgent: "Google-Extended",
        allow: "/",
        disallow: "/private/",
      },
    ],
    sitemap: "https://alexseif.com/sitemap.xml",
  };
}
