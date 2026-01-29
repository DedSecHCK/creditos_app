function pad(num: number, size: number): string {
    let s = num.toString(num);
    while (s.length < size) s = "0" + s;
    return s;
}

export function generateClienteCode(sequence: number, year?: number): string {
    const y = year ?? new Date().getFullYear();
    return `CLT-${y}-${pad(sequence, 5)}`;
}

export function generateCreditoCode(sequence: number, year?: number): string {
    const y = year ?? new Date().getFullYear();
    return `CRD-${y}-${pad(sequence, 5)}`;
}

export function generatePagoCode(sequence: number, year?: number): string {
    const y = year ?? new Date().getFullYear();
    return `PAY-${y}-${pad(sequence, 5)}`;
}