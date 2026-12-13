import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputPath = resolve(root, "src/data/github.json");
const fallbackPath = resolve(root, "src/data/github.example.json");
const user = "lakkireddymahakanth-eng";

try {
  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const response = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&type=owner`, {
    headers,
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);

  const repositories = await response.json();
  const stats = Object.fromEntries(repositories.map((repo) => [repo.name.toLowerCase(), {
    stars: repo.stargazers_count,
    language: repo.language,
    lastPush: repo.pushed_at,
    url: repo.html_url,
  }]));
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify({ fetchedAt: new Date().toISOString(), repositories: stats }, null, 2)}\n`);
  console.log(`Fetched GitHub stats for ${Object.keys(stats).length} repositories.`);
} catch (error) {
  try {
    const fallback = await readFile(fallbackPath, "utf8");
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, fallback);
    console.warn(`GitHub stats unavailable; using the committed fallback (${error.message}).`);
  } catch (fallbackError) {
    console.warn(`GitHub stats unavailable and fallback could not be read (${fallbackError.message}). Continuing without stats.`);
  }
}
