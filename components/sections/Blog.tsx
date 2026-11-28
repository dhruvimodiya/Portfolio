import SectionLabel from "@/components/ui/SectionLabel";
import { ArrowUpRight } from "lucide-react";
import { blogPosts } from "@/lib/data";

export default function Blog() {
  return (
    <section
      id="blog"
      className="chapter"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      <SectionLabel
        index="04"
        title="WRITING"
        subtitle="IDEAS WORTH SHARING"
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(32px, 5vw, 80px)",
          alignItems: "start",
        }}
      >
        {/* Heading */}
        <div>
          <h2
            style={{
              fontSize: "clamp(28px, 3.5vw, 48px)",
              fontWeight: 450,
              lineHeight: 1.1,
              letterSpacing: "-1px",
              marginBottom: "16px",
            }}
          >
            A developer&apos;s notes.
            <br />
            <em>On craft &amp; curiosity.</em>
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "14px", lineHeight: 1.7 }}>
            Thoughts on frontend engineering, animation, WebGL, and building
            things people love to use.
          </p>
        </div>

        {/* Posts */}
        <div>
          {blogPosts.map((post, i) => (
            <a
              key={post.id}
              href={post.href}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "24px",
                padding: "24px 0",
                borderBottom: "1px solid var(--line)",
                borderTop: i === 0 ? "1px solid var(--line)" : undefined,
                transition: "color 0.2s",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "center",
                    marginBottom: "8px",
                  }}
                >
                  <span
                    style={{
                      padding: "3px 8px",
                      borderRadius: "100px",
                      border: "1px solid var(--line)",
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "9px",
                      letterSpacing: "0.8px",
                      color: "var(--accent)",
                    }}
                  >
                    {post.tag}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "9px",
                      color: "var(--muted)",
                      letterSpacing: "0.8px",
                    }}
                  >
                    {post.date} · {post.readTime} read
                  </span>
                </div>
                <h3
                  style={{
                    fontSize: "clamp(16px, 1.4vw, 20px)",
                    fontWeight: 450,
                    marginBottom: "6px",
                  }}
                >
                  {post.title}
                </h3>
                <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: 1.6 }}>
                  {post.summary}
                </p>
              </div>
              <ArrowUpRight
                size={16}
                style={{ color: "var(--muted)", flexShrink: 0, marginTop: "4px" }}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
