import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, "dist");
const DIST_HTML = path.join(DIST_DIR, "cv", "index.html");
const PUBLIC_PDF = path.join(ROOT, "public", "jiri-grill-cv.pdf");
const DIST_PDF = path.join(DIST_DIR, "jiri-grill-cv.pdf");

function findChrome() {
	const candidates = [
		process.env.CHROME_PATH,
		"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
		"/Applications/Chromium.app/Contents/MacOS/Chromium",
		"/usr/bin/google-chrome",
		"/usr/bin/chromium",
		"/usr/bin/chromium-browser",
	].filter(Boolean);

	for (const candidate of candidates) {
		if (fs.existsSync(candidate)) {
			return candidate;
		}
	}
	throw new Error("Chrome/Chromium binary not found. Set CHROME_PATH to generate the CV PDF.");
}

if (!fs.existsSync(DIST_HTML)) {
	throw new Error("dist/cv/index.html not found. Run `npm run build` before `npm run pdf`.");
}

const html = fs.readFileSync(DIST_HTML, "utf8");
const inlinedHtml = html
	.replace(/<link rel="stylesheet" href="(\/_astro\/[^"]+)">/g, (_, href) => {
		const cssPath = path.join(DIST_DIR, href.replace(/^\//, ""));
		const css = fs.readFileSync(cssPath, "utf8");
		return `<style>${css}</style>`;
	})
	.replace("</head>", "<style>@media print { @page { size: A4; } }</style></head>");

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "jirigrill-pdf-"));
const tmpHtml = path.join(tmpDir, "cv.html");
fs.writeFileSync(tmpHtml, inlinedHtml, "utf8");

try {
	const chrome = findChrome();
	try {
		execFileSync(
			chrome,
			[
				"--headless=new",
				"--disable-gpu",
				"--log-level=3",
				"--no-pdf-header-footer",
				`--print-to-pdf=${PUBLIC_PDF}`,
				`file://${tmpHtml}`,
			],
			{ stdio: "pipe" },
		);
	} catch (error) {
		if (error?.stderr) {
			process.stderr.write(error.stderr);
		}
		throw error;
	}
	fs.copyFileSync(PUBLIC_PDF, DIST_PDF);
	console.log(`Generated ${PUBLIC_PDF}`);

	try {
		const info = execFileSync("pdfinfo", [PUBLIC_PDF], { encoding: "utf8" });
		const match = info.match(/^Pages:\s+(\d+)/m);
		if (match) {
			console.log(`PDF pages: ${match[1]}`);
			if (Number(match[1]) > 1) {
				console.warn("WARNING: CV PDF exceeds 1 page.");
			}
		}
	} catch {
		// pdfinfo is optional
	}
} finally {
	fs.rmSync(tmpDir, { recursive: true, force: true });
}
