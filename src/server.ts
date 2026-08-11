import "./lib/error-capture";
import fs from "fs";
import path from "path";

const filesToCopy = [
  {
    src: 'C:\\Users\\Sumit Goswami\\.gemini\\antigravity-ide\\brain\\e50308fb-f00b-4c15-955d-f594a180e28c\\media__1786283394752.pdf',
    dest: './public/projects/genesis-classes.pdf'
  },
  {
    src: 'C:\\Users\\Sumit Goswami\\.gemini\\antigravity-ide\\brain\\e50308fb-f00b-4c15-955d-f594a180e28c\\genesis_cover_1786284030052.png',
    dest: './public/projects/genesis-classes.png'
  },
  {
    src: 'C:\\Users\\Sumit Goswami\\.gemini\\antigravity-ide\\brain\\e50308fb-f00b-4c15-955d-f594a180e28c\\media__1786283395349.pdf',
    dest: './public/projects/nature-farm.pdf'
  },
  {
    src: 'C:\\Users\\Sumit Goswami\\.gemini\\antigravity-ide\\brain\\e50308fb-f00b-4c15-955d-f594a180e28c\\nature_farm_cover_1786284043416.png',
    dest: './public/projects/nature-farm.png'
  },
  {
    src: 'C:\\Users\\Sumit Goswami\\.gemini\\antigravity-ide\\brain\\4eff38fd-d64a-4fcb-a847-d069c8eed417\\media__1786369723561.pdf',
    dest: './public/projects/meiosis-publications.pdf'
  },
  {
    src: 'C:\\Users\\Sumit Goswami\\.gemini\\antigravity-ide\\brain\\4eff38fd-d64a-4fcb-a847-d069c8eed417\\meiosis_cover_1786370953995.png',
    dest: './public/projects/meiosis-publications.png'
  },
  {
    src: 'C:\\Users\\Sumit Goswami\\.gemini\\antigravity-ide\\brain\\4eff38fd-d64a-4fcb-a847-d069c8eed417\\media__1786373994039.png',
    dest: './public/hero.png'
  },
  {
    src: 'C:\\Users\\Sumit Goswami\\.gemini\\antigravity-ide\\brain\\4eff38fd-d64a-4fcb-a847-d069c8eed417\\media__1786372523858.png',
    dest: './public/about-portrait.png'
  }
];

try {
  filesToCopy.forEach(file => {
    if (fs.existsSync(file.src)) {
      const destDir = path.dirname(file.dest);
      if (!fs.existsSync(destDir)) {
        fs.mkdirSync(destDir, { recursive: true });
      }
      fs.copyFileSync(file.src, file.dest);
      console.log(`Auto-copied asset: ${path.basename(file.dest)}`);
    } else {
      console.warn(`Source file not found for auto-copy: ${file.src}`);
    }
  });
} catch (err) {
  console.error("Auto-copy of project assets failed:", err);
}


import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
