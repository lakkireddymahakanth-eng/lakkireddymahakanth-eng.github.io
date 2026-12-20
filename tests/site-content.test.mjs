import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const root = new URL("../", import.meta.url).pathname.replace(/^\//, "");
const projectDirectory = join(root, "src", "content", "projects");
const projectFiles = readdirSync(projectDirectory).filter((file) => file.endsWith(".md"));

function frontmatter(source) {
  const match = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n/);
  assert.ok(match, "project must start with YAML frontmatter");
  return match[1];
}

test("each project has the required content fields and a real cover image", () => {
  assert.ok(projectFiles.length >= 8, "the project archive should include the curated projects");

  for (const file of projectFiles) {
    const source = readFileSync(join(projectDirectory, file), "utf8");
    const data = frontmatter(source);
    for (const field of ["title", "summary", "track", "stack", "repo", "cover", "metrics", "role", "featured", "order", "date"]) {
      assert.match(data, new RegExp(`^${field}:`, "m"), `${file} must define ${field}`);
    }

    const summary = data.match(/^summary:\s*["']?(.+?)["']?\s*$/m)?.[1];
    assert.ok(summary && summary.length <= 160, `${file} summary must be present and at most 160 characters`);

    const cover = data.match(/^cover:\s*["'](.*?)['"]\s*$/m)?.[1];
    assert.ok(cover?.startsWith("/"), `${file} cover must be a public path`);
    assert.ok(existsSync(join(root, "public", cover.slice(1))), `${file} cover ${cover} must exist`);
    // Unverified metrics must be marked "TODO:" in the metric value (the site hides them).
    // Nothing else that visitors can see may contain TODO text.
    const visible = source.replace(/^\s*-\s*\{\s*label:[^}]*value:\s*"TODO:[^"]*"\s*\}\s*$/gm, "");
    assert.doesNotMatch(visible, /TODO/, `${file} must not show TODO text to visitors`);
    assert.doesNotMatch(source, /supplied notes|available materials|this workspace/i, `${file} must not contain internal drafting notes`);

    const repo = data.match(/^repo:\s*["'](.*?)['"]\s*$/m)?.[1];
    assert.ok(repo && URL.canParse(repo) && new URL(repo).protocol === "https:", `${file} must link to an HTTPS repository`);
    assert.doesNotMatch(source, /<fill in>|lorem ipsum/i, `${file} must not contain draft placeholders`);
  }
});

test("Astro route, collection config, and deployment workflow are present", () => {
  for (const file of [
    "src/content.config.ts",
    "src/pages/index.astro",
    "src/pages/about.astro",
    "src/pages/projects/index.astro",
    "src/pages/projects/[slug].astro",
    ".github/workflows/deploy.yml",
  ]) {
    assert.ok(existsSync(join(root, file)), `${file} should exist`);
  }
  assert.match(readFileSync(join(root, "src", "pages", "projects", "[slug].astro"), "utf8"), /params:\s*\{\s*slug:\s*project\.slug/);
  assert.match(readFileSync(join(root, "src", "components", "ProjectCard.astro"), "utf8"), /project\.slug/);
});

test("GitHub stats fallback is valid JSON and the fetcher is best effort", () => {
  const fallback = JSON.parse(readFileSync(join(root, "src", "data", "github.example.json"), "utf8"));
  assert.deepEqual(fallback.repositories, {});
  const fetcher = readFileSync(join(root, "scripts", "fetch-github-stats.mjs"), "utf8");
  assert.match(fetcher, /AbortSignal\.timeout/);
  assert.match(fetcher, /catch \(error\)/);
  assert.match(fetcher, /github\.example\.json/);
});

test("project SVG covers have well-formed XML text", () => {
  const imageDirectory = join(root, "public", "images", "projects");
  const images = readdirSync(imageDirectory).filter((file) => file.endsWith(".svg"));
  assert.ok(images.length >= 8);
  for (const file of images) {
    const svg = readFileSync(join(imageDirectory, file), "utf8");
    assert.match(svg, /^<svg\b[\s\S]*<\/svg>\s*$/i, `${file} should contain an SVG root`);
    assert.doesNotMatch(svg, /&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[\da-f]+;)/i, `${file} must escape ampersands`);
  }
});

test("new public GitHub projects are represented in the project archive", () => {
  const contents = projectFiles.map((file) => readFileSync(join(projectDirectory, file), "utf8")).join("\n");
  for (const repo of ["ask-the-data-agent", "dsa-lakehouse-pipeline"]) {
    assert.match(contents, new RegExp(`github\\.com/lakkireddymahakanth-eng/${repo}`));
  }
  assert.ok(existsSync(join(root, "scripts", "sync-github-projects.mjs")), "scheduled project sync script should exist");
});

test("profile contact email is rendered through a configured mailto link and portrait asset exists", () => {
  const config = readFileSync(join(root, "src", "config", "site.ts"), "utf8");
  const contactPanel = readFileSync(join(root, "src", "components", "ContactPanel.astro"), "utf8");
  assert.match(config, /email:\s*"[^"]*"/);
  const email = config.match(/^\s*email:\s*"([^"]*)"/m)?.[1];
  if (email) assert.match(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, "configured email must be valid for a mailto link");
  assert.match(config, /linkedin:\s*"https:\/\/www\.linkedin\.com\/in\//);
  assert.match(contactPanel, /href=\{emailHref\(site\.email\)\}/);
  assert.match(contactPanel, /isConfigured\(site\.email\)/);
  assert.match(config, /return `mailto:\$\{email\.trim\(\)\}/);
  assert.ok(existsSync(join(root, "public", "images", "profile-placeholder.svg")));
});

test("résumé shows professional experience before education, and About uses it", () => {
  const resume = readFileSync(join(root, "src", "components", "Resume.astro"), "utf8");
  const about = readFileSync(join(root, "src", "pages", "about.astro"), "utf8");
  assert.ok(resume.indexOf('id="experience"') > -1 && resume.indexOf('id="experience"') < resume.indexOf('id="education"'));
  assert.match(about, /<Resume \/>/);
  const config = readFileSync(join(root, "src", "config", "site.ts"), "utf8");
  assert.match(config, /role: "AI Intern"/);
  assert.match(config, /role: "Data Associate"/);
});

test("certifications page shows the Anthropic Academy courses; home page only links to it", () => {
  const home = readFileSync(join(root, "src", "pages", "index.astro"), "utf8");
  const page = readFileSync(join(root, "src", "pages", "certifications.astro"), "utf8");
  const config = readFileSync(join(root, "src", "config", "site.ts"), "utf8");
  assert.match(page, /id="anthropic-academy"/);
  assert.doesNotMatch(home, /anthropic-academy/);
  assert.match(config, /href: "\/certifications\/"/);
  for (const course of ["Claude Code in action", "Introduction to Model Context Protocol", "Model Context Protocol: Advanced topics", "AI Fluency: Framework and foundations", "AI capabilities and limitations", "Claude 101"]) {
    assert.match(config, new RegExp(`name: "${course}"`), `${course} must be listed`);
  }
});
