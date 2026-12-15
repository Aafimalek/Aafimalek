// One-off: downloads the toolbox logos into assets/logos/ so the hourly build never hits a CDN.
// Re-run from the repo root only when you add a tool: node scripts/fetch-logos.mjs
import { writeFileSync, mkdirSync } from "node:fs";

const D = (n, v = "original") => `https://cdn.jsdelivr.net/gh/devicons/devicon@2.18.0/icons/${n}/${n}-${v}.svg`;
const L = (n) => `https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/${n}.svg`;
const S = (n) => `https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/${n}.svg`;
const GH = (org) => `https://github.com/${org}.png?size=96`;

const SOURCES = {
  pytorch: D("pytorch"), tensorflow: D("tensorflow"), keras: D("keras"), scikitlearn: D("scikitlearn"),
  huggingface: L("huggingface-color"), unsloth: L("unsloth-color"), opencv: D("opencv"), gymnasium: GH("Farama-Foundation"),
  langgraph: L("langgraph-color"), langchain: L("langchain-color"), crewai: L("crewai-color"), mcp: L("mcp"),
  ollama: L("ollama"), groq: L("groq"), openai: L("openai"), gemini: L("gemini-color"), claude: L("claude-color"), livekit: L("livekit"),
  pandas: D("pandas"), numpy: D("numpy"), chroma: GH("chroma-core"), meta: L("meta-color"), qdrant: S("qdrant"),
  neo4j: D("neo4j"), postgresql: D("postgresql"), mongodb: D("mongodb"), sqlite: D("sqlite"), redis: D("redis"),
  fastapi: D("fastapi"), flask: D("flask"), streamlit: D("streamlit"), nodejs: D("nodejs"), express: D("express"), clerk: S("clerk"),
  nextjs: D("nextjs"), react: D("react"), tailwindcss: D("tailwindcss"), shadcnui: S("shadcnui"), d3js: D("d3js"), pyodide: GH("pyodide"),
  docker: D("docker"), aws: L("aws-color"), vercel: D("vercel"), azure: L("azure-color"), githubactions: D("githubactions"),
  jupyter: D("jupyter"), kaggle: D("kaggle"), puppeteer: D("puppeteer"), selenium: D("selenium"), manim: GH("ManimCommunity"),
};

mkdirSync("assets/logos", { recursive: true });
for (const [key, url] of Object.entries(SOURCES)) {
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) throw new Error(`${key}: ${res.status} ${url}`);
  const png = (res.headers.get("content-type") || "").includes("image/png");
  writeFileSync(`assets/logos/${key}.${png ? "png" : "svg"}`, Buffer.from(await res.arrayBuffer()));
  console.log("ok", key);
}
