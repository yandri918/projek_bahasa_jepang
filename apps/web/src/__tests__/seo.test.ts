import { describe, expect, it } from "vitest";
import { createPageMetadata } from "@/lib/seo";

describe("createPageMetadata", () => {
  it("generates canonical, OpenGraph, and Twitter metadata", () => {
    const meta = createPageMetadata({
      title: "Belajar JLPT N5–N1",
      description: "Kurikulum terstruktur bahasa Jepang dari N5 hingga N1.",
      path: "/belajar",
      keywords: ["kurikulum JLPT"],
    });

    expect(meta.title).toBe("Belajar JLPT N5–N1");
    expect(meta.alternates?.canonical).toBe("/belajar");
    expect(meta.openGraph?.title).toBe("Belajar JLPT N5–N1 | AI Sensei");
    expect(meta.openGraph?.url).toBe("/belajar");
    expect(meta.twitter?.title).toBe("Belajar JLPT N5–N1 | AI Sensei");
    expect(meta.robots).toBeUndefined();
  });

  it("sets noindex/nofollow when noIndex is true", () => {
    const meta = createPageMetadata({
      title: "Admin CMS",
      description: "Panel admin.",
      path: "/admin",
      noIndex: true,
    });

    expect(meta.robots).toEqual({ index: false, follow: false });
  });
});
