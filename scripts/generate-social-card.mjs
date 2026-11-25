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

const sansRegular = readFont([
	"/System/Library/Fonts/Supplemental/Arial.ttf",
	"/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
]);
const sansBold = readFont([
	"/System/Library/Fonts/Supplemental/Arial Bold.ttf",
	"/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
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
			fontFamily: "Sans",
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
						padding: "56px 72px 52px 72px",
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
												fontFamily: "Mono",
												fontSize: "21px",
												fontWeight: 700,
												color: "#cba6f7",
												letterSpacing: "0.02em",
											},
											children: "AI Agent Engineering · Data Platforms",
										},
									},
									{
										type: "div",
										props: {
											style: {
												marginTop: "14px",
												fontSize: "80px",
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
												fontSize: "27px",
												fontWeight: 400,
												color: "#bac2de",
											},
											children:
												"Senior AI & Data Platform Engineer · Ex-Workday · Available immediately",
										},
									},
									{
										type: "div",
										props: {
											style: {
												marginTop: "36px",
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
												fontSize: "23px",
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
		{ name: "Sans", data: sansRegular, weight: 400, style: "normal" },
		{ name: "Sans", data: sansBold, weight: 700, style: "normal" },
		{ name: "Mono", data: monoRegular, weight: 400, style: "normal" },
		{ name: "Mono", data: monoBold, weight: 700, style: "normal" },
	],
});

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(OUT_PATH);
console.log(`Generated ${OUT_PATH}`);
