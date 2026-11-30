// SIRET : 14 chiffres. Les espaces et points saisis par le prospect sont ignorés.
export function normalizeSiret(value: string): string {
  return value.replace(/[\s.\-]/g, "");
}

export function isValidSiret(value: string): boolean {
  return /^\d{14}$/.test(normalizeSiret(value));
}
