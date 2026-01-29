export function toNumberOrNull(value: string): number | null {
    const num = Number(value);
    return Number.isFinite(num) ? num : null;
}
