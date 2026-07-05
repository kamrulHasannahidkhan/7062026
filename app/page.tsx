async function getContent() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/content`, { cache: "no-store" });

    if (!res.ok) {
      console.error("API returned non-OK status:", res.status);
      return { title: "", headline: "" };
    }

    const text = await res.text();
    if (!text) return { title: "", headline: "" };

    return JSON.parse(text);
  } catch (err) {
    console.error("Failed to fetch content:", err);
    return { title: "", headline: "" };
  }
}

export default async function HomePage() {
  const { title, headline } = await getContent();

  return (
    <div style={{ textAlign: "center", padding: 40 }}>
      <h2>{title || "No title set yet"}</h2>
      <h1>{headline || "No headline set yet"}</h1>
    </div>
  );
}