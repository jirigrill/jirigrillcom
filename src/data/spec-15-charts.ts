import rawCharts from "./spec-15-case-study-charts.json";

export interface MetricPairSeries {
	unit: string;
	run1: [number, number];
	run2: [number, number];
	deltaPct: [number, number];
}

export interface RoleScopeData {
	categories: [string, string];
	totalTokensM: MetricPairSeries;
	nominalUsd: MetricPairSeries;
	agentTimeMin: MetricPairSeries;
}

export interface ModelUsdRow {
	model: string;
	run1Usd: number;
	run2Usd: number;
	run2SharePct: number;
}

export interface TicketStats {
	rounds: number;
	agentMin: number;
	totalTokensM: number;
	uncachedK: number;
}

export interface TicketComparisonItem {
	id: string;
	label: string;
	run1: TicketStats;
	run2: TicketStats;
}

export interface MicroBenchmarkMetric {
	label: string;
	baseline: number;
	treatment: number | null;
	deltaPct: number | null;
}

export interface MicroBenchmarkExperiment {
	id: string;
	name: string;
	decisionThreshold: string;
	verdict: string;
	metrics: MicroBenchmarkMetric[];
}

export interface QualityMetric {
	label: string;
	run1: number;
	run2: number;
	unit: string;
	higherIsBetter: boolean;
	note?: string;
}

export interface Spec15ChartsData {
	meta: typeof rawCharts.meta;
	charts: {
		"totals-adjusted": {
			id: string;
			title: string;
			subtitle: string;
			type: string;
			categories: [string, string];
			metrics: {
				totalTokensM: MetricPairSeries;
				nominalUsd: MetricPairSeries;
				agentTimeMin: MetricPairSeries;
				uncachedTokensM: MetricPairSeries;
			};
		};
		"waste-share": {
			id: string;
			title: string;
			subtitle: string;
			type: string;
			categories: string[];
			series: [
				{ name: string; valuesPct: number[]; rawValues: string[] },
				{ name: string; valuesPct: number[]; rawValues: string[] },
			];
		};
		"builder-vs-verifier-tug-of-war": {
			id: string;
			title: string;
			subtitle: string;
			type: string;
			scopes: {
				allExcl22: RoleScopeData;
				mergedOnlyExcl22: RoleScopeData;
			};
			byModelAllRawUsd: ModelUsdRow[];
		};
		"per-ticket-comparison": {
			id: string;
			title: string;
			subtitle: string;
			type: string;
			items: TicketComparisonItem[];
		};
		"micro-benchmarks": {
			id: string;
			title: string;
			subtitle: string;
			type: string;
			experiments: MicroBenchmarkExperiment[];
		};
		"quality-and-tests": {
			id: string;
			title: string;
			subtitle: string;
			type: string;
			metrics: QualityMetric[];
		};
	};
}

export const spec15Charts = rawCharts as unknown as Spec15ChartsData;

export function formatDelta(deltaPct: number): string {
	const sign = deltaPct > 0 ? "+" : "";
	return `${sign}${deltaPct.toFixed(1)}%`;
}
