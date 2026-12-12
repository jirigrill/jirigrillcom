import fs from "node:fs";
import path from "node:path";
import satori from "satori";
import sharp from "sharp";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "public", "social-card.png");

function readFont(candidates) {
	for (const candidate of candidates) {
		if (fs.existsSync(candidate)) {
			return fs.readFileSync(candidate);
		}
	}
	throw new Error(`No matching font found in: ${candidates.join(", ")}`);
}

async function fetchGoogleFont(family, weight) {
	const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&display=swap`;
	const css = await fetch(cssUrl, {
		headers: {
			// Request TrueType (.ttf) which Satori supports natively.
			"User-Agent": "Mozilla/5.0 (compatible; SatoriFontFetcher/1.0)",
		},
	}).then((res) => {
		if (!res.ok) throw new Error(`Failed to fetch Google Font CSS for ${family} ${weight}`);
		return res.text();
	});

	const match = css.match(/src:\s*url\((https:\/\/[^)]+\.ttf)\)/);
	if (!match) {
		throw new Error(`Could not find TTF URL for ${family} ${weight}`);
	}

	const fontRes = await fetch(match[1]);
	if (!fontRes.ok) throw new Error(`Failed to download font file for ${family} ${weight}`);
	return Buffer.from(await fontRes.arrayBuffer());
}

const [interRegular, interBold, ptSerifRegular] = await Promise.all([
	fetchGoogleFont("Inter", 400),
	fetchGoogleFont("Inter", 700),
	fetchGoogleFont("PT Serif", 400),
]);

const monoRegular = readFont([
	"/System/Library/Fonts/Supplemental/Courier New.ttf",
	"/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
]);
const monoBold = readFont([
	"/System/Library/Fonts/Supplemental/Courier New Bold.ttf",
	"/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
]);

const card = {
	type: "div",
	props: {
		style: {
			width: "1200px",
			height: "630px",
			display: "flex",
			flexDirection: "column",
			backgroundColor: "#1e1e2e",
			color: "#cdd6f4",
			fontFamily: "Inter",
		},
		children: [
			{
				type: "div",
				props: {
					style: {
						width: "100%",
						height: "10px",
						backgroundColor: "#cba6f7",
					},
				},
			},
			{
				type: "div",
				props: {
					style: {
						flex: 1,
						display: "flex",
						flexDirection: "column",
						justifyContent: "space-between",
						padding: "52px 72px 50px 72px",
					},
					children: [
						{
							type: "div",
							props: {
								style: {
									display: "flex",
									flexDirection: "column",
								},
								children: [
									{
										type: "div",
										props: {
											style: {
												display: "flex",
												alignItems: "center",
												justifyContent: "space-between",
											},
											children: [
												{
													type: "div",
													props: {
														style: {
															fontFamily: "Mono",
															fontSize: "21px",
															fontWeight: 700,
															color: "#cba6f7",
															letterSpacing: "0.02em",
														},
														children: "Ex-Workday · 10+ yrs Data · 2 yrs AI Agents",
													},
												},
												{
													type: "svg",
													props: {
														width: 56,
														height: 56,
														viewBox: "0 0 36 36",
														children: {
															type: "path",
															props: {
																d: "M18 36C27.9411 36 36 27.9411 36 18C36 8.05887 27.9411 0 18 0C8.05888 0 0 8.05887 0 18C0 27.9411 8.05888 36 18 36ZM13 10H16V26H8V20H11V23H13V10ZM18 10H28V13H21V23H25V20H23V17H28V26H18V10Z",
																fill: "#cba6f7",
																fillRule: "evenodd",
																clipRule: "evenodd",
															},
														},
													},
												},
											],
										},
									},
									{
										type: "div",
										props: {
											style: {
												marginTop: "6px",
												fontSize: "78px",
												fontWeight: 700,
												lineHeight: 1.05,
												letterSpacing: "-0.02em",
												color: "#cdd6f4",
											},
											children: "Jiří Grill",
										},
									},
									{
										type: "div",
										props: {
											style: {
												marginTop: "18px",
												fontFamily: "PT Serif",
												fontSize: "27px",
												fontWeight: 400,
												color: "#bac2de",
											},
											children: "Senior AI & Data Platform Engineer · Available immediately",
										},
									},
									{
										type: "div",
										props: {
											style: {
												marginTop: "34px",
												display: "flex",
												flexDirection: "column",
												gap: "16px",
												padding: "24px 30px",
												borderRadius: "14px",
												backgroundColor: "#252538",
												border: "1px solid rgba(166, 173, 200, 0.22)",
												fontFamily: "Mono",
												fontSize: "21px",
											},
											children: [
												{
													type: "div",
													props: {
														style: { display: "flex", alignItems: "center" },
														children: [
															{
																type: "div",
																props: {
																	style: {
																		width: "92px",
																		fontWeight: 700,
																		color: "#cba6f7",
																	},
																	children: "AI",
																},
															},
															{
																type: "div",
																props: {
																	style: { color: "#cdd6f4" },
																	children:
																		"Python · LLMs · LangGraph · LangSmith · Guardrails · Evals",
																},
															},
														],
													},
												},
												{
													type: "div",
													props: {
														style: { display: "flex", alignItems: "center" },
														children: [
															{
																type: "div",
																props: {
																	style: {
																		width: "92px",
																		fontWeight: 700,
																		color: "#cba6f7",
																	},
																	children: "Data",
																},
															},
															{
																type: "div",
																props: {
																	style: { color: "#cdd6f4" },
																	children:
																		"SQL · ETL · dbt · BigQuery · Snowflake · GCP · AWS · Docker",
																},
															},
														],
													},
												},
											],
										},
									},
								],
							},
						},
						{
							type: "div",
							props: {
								style: {
									display: "flex",
									justifyContent: "space-between",
									alignItems: "center",
									paddingTop: "24px",
									borderTop: "1px solid rgba(166, 173, 200, 0.2)",
								},
								children: [
									{
										type: "div",
										props: {
											style: {
												fontSize: "22px",
												color: "#9399b2",
											},
											children: "Prague · Relocation · Remote (CET / GMT)",
										},
									},
									{
										type: "div",
										props: {
											style: {
												fontFamily: "Mono",
												fontSize: "24px",
												fontWeight: 700,
												color: "#cba6f7",
											},
											children: "jirigrill.com",
										},
									},
								],
							},
						},
					],
				},
			},
		],
	},
};

const svg = await satori(card, {
	width: 1200,
	height: 630,
	fonts: [
		{ name: "Inter", data: interRegular, weight: 400, style: "normal" },
		{ name: "Inter", data: interBold, weight: 700, style: "normal" },
		{ name: "PT Serif", data: ptSerifRegular, weight: 400, style: "normal" },
		{ name: "Mono", data: monoRegular, weight: 400, style: "normal" },
		{ name: "Mono", data: monoBold, weight: 700, style: "normal" },
	],
});

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(OUT_PATH);
console.log(`Generated ${OUT_PATH}`);
