export function formatMonth(value?: string): string {
	if (!value) return "Present";
	const [year, month] = value.split("-").map(Number);
	if (!month) return String(year);
	const date = new Date(Date.UTC(year ?? 2000, month - 1, 1));
	return date.toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
}

export function formatPeriod(start: string, end?: string): string {
	return `${formatMonth(start)} — ${formatMonth(end)}`;
}
