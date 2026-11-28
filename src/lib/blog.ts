import fs from "fs";
import path from "path";

export interface BlogFAQ {
  q: string;
  a: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
  relatedToolTitle: string;
  relatedToolHref: string;
  faqs: BlogFAQ[];
}

export interface BlogPost extends BlogPostMeta {
  contentHtml: string;
  introHtml: string;
}

const BLOG_DIR = path.join(process.cwd(), "src", "content", "blog");

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const normalized = raw.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { data: {}, body: normalized };
  }
  const endIdx = normalized.indexOf("\n---\n", 4);
  if (endIdx === -1) {
    return { data: {}, body: normalized };
  }
  const fmBlock = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5).trim();
  const data: Record<string, string> = {};
  for (const line of fmBlock.split("\n")) {
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    let val = line.slice(colon + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    data[key] = val;
  }
  return { data, body };
}

function inlineMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="color:var(--accent);text-decoration:underline;">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, '<code style="background:var(--bg-elevated);padding:2px 6px;border-radius:5px;font-size:0.9em;">$1</code>');
}

function markdownToHtml(md: string): string {
  const lines = md.split("\n");
  const out: string[] = [];
  let inList = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) {
      if (inList) {
        out.push("</ul>");
        inList = false;
      }
      continue;
    }

    if (line.startsWith("## ")) {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<h2 style="font-size:24px;font-weight:700;margin:32px 0 12px;color:var(--text-primary);">${inlineMarkdown(line.slice(3))}</h2>`);
    } else if (line.startsWith("### ")) {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<h3 style="font-size:18px;font-weight:600;margin:22px 0 8px;color:var(--text-primary);">${inlineMarkdown(line.slice(4))}</h3>`);
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      if (!inList) {
        out.push('<ul style="margin:12px 0 18px 20px;display:flex;flex-direction:column;gap:8px;color:var(--text-secondary);">');
        inList = true;
      }
      out.push(`<li>${inlineMarkdown(line.slice(2))}</li>`);
    } else {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<p style="margin:0 0 16px;line-height:1.75;color:var(--text-secondary);font-size:16px;">${inlineMarkdown(line)}</p>`);
    }
  }
  if (inList) out.push("</ul>");
  return out.join("\n");
}

export function getAllBlogPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"));
  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
    const { data } = parseFrontmatter(raw);
    let faqs: BlogFAQ[] = [];
    try {
      if (data.faqs) faqs = JSON.parse(data.faqs);
    } catch {
      faqs = [];
    }
    return {
      slug,
      title: data.title || slug,
      metaTitle: data.metaTitle || `${data.title || slug} | HappyQR`,
      description: data.description || "",
      date: data.date || "2026-11-01",
      author: data.author || "Team HappyQR",
      category: data.category || "Guides",
      readTime: data.readTime || "5 min read",
      relatedToolTitle: data.relatedToolTitle || "Try HappyQR Generator",
      relatedToolHref: data.relatedToolHref || "/#generator",
      faqs,
    };
  });
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, body } = parseFrontmatter(raw);
  let faqs: BlogFAQ[] = [];
  try {
    if (data.faqs) faqs = JSON.parse(data.faqs);
  } catch {
    faqs = [];
  }

  // Split intro (everything before the first ## heading)
  const firstH2 = body.indexOf("\n## ");
  const introMd = firstH2 !== -1 ? body.slice(0, firstH2) : body.split("\n\n")[0] || "";
  const restMd = firstH2 !== -1 ? body.slice(firstH2 + 1) : body.slice(introMd.length).trim();

  return {
    slug,
    title: data.title || slug,
    metaTitle: data.metaTitle || `${data.title || slug} | HappyQR`,
    description: data.description || "",
    date: data.date || "2026-11-01",
    author: data.author || "Team HappyQR",
    category: data.category || "Guides",
    readTime: data.readTime || "5 min read",
    relatedToolTitle: data.relatedToolTitle || "Try HappyQR Generator",
    relatedToolHref: data.relatedToolHref || "/#generator",
    faqs,
    introHtml: markdownToHtml(introMd),
    contentHtml: markdownToHtml(restMd),
  };
}
