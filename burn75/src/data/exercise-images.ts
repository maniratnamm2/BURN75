const modules = import.meta.glob<string>("../assets/exercises/*.jpg", {
  eager: true,
  import: "default",
});

const images: Record<string, string> = {};
for (const [path, url] of Object.entries(modules)) {
  const slug = path.split("/").pop()?.replace(".jpg", "");
  if (slug) images[slug] = url;
}

export function exerciseImage(slug: string): string | undefined {
  return images[slug];
}
