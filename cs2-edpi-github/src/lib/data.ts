export const DPI_VALUES = [400, 800, 1600, 3200] as const;

export type DpiValue = (typeof DPI_VALUES)[number];

export function generateSensValues(): number[] {
  const values: number[] = [];
  for (let i = 0.40; i <= 3.005; i += 0.05) {
    values.push(Math.round(i * 100) / 100);
  }
  return values;
}

export const SENS_VALUES = generateSensValues();

export function calcEdpi(sens: number, dpi: number): number {
  return Math.round(sens * dpi);
}

export function classifyEdpi(edpi: number): string {
  if (edpi < 600) return 'Low';
  if (edpi <= 1200) return 'Medium';
  return 'High';
}

export function classifyEdpiSlug(edpi: number): string {
  if (edpi < 600) return 'low';
  if (edpi <= 1200) return 'medium';
  return 'high';
}

export function sensToSlug(sens: number): string {
  return sens.toFixed(2).replace('.', '-');
}

export function slugToSens(slug: string): number {
  return parseFloat(slug.replace('-', '.'));
}

export function formatSens(sens: number): string {
  return sens.toFixed(2);
}

export function dpiSlug(dpi: number): string {
  return `${dpi}-dpi`;
}

export function getPageUrl(dpi: number, sens: number): string {
  return `/${dpiSlug(dpi)}/${sensToSlug(sens)}-sens/`;
}

export function getHubUrl(dpi: number): string {
  return `/${dpiSlug(dpi)}/`;
}

export function getNearbySens(sens: number): number[] {
  const nearby: number[] = [];
  const lower = Math.round((sens - 0.05) * 100) / 100;
  const upper = Math.round((sens + 0.05) * 100) / 100;
  if (lower >= 0.40) nearby.push(lower);
  if (upper <= 3.00) nearby.push(upper);
  return nearby;
}
