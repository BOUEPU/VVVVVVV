import type { ProposalItem, SectorItem } from '../data/pacteData';

export interface SectorBreakdown {
  id: SectorItem['id'];
  name: string;
  share: number;
  amount: number;
  color: string;
}

export function sanitizeAmount(value: number | string): number {
  const num = typeof value === 'string' ? Number(value) : value;
  if (!Number.isFinite(num) || num < 0) {
    return 0;
  }
  return num;
}

export function formatCurrency(amount: number, currency = 'DH'): string {
  const safeAmount = sanitizeAmount(amount);
  const cleanCurrency = currency.trim() || 'DH';
  return `${Math.round(safeAmount).toLocaleString('fr-FR')} ${cleanCurrency}`;
}

export function calculateTaxBreakdown(
  totalTax: number | string,
  sectors: SectorItem[]
): SectorBreakdown[] {
  const validTotal = sanitizeAmount(totalTax);
  return sectors.map((sector) => ({
    id: sector.id,
    name: sector.name,
    share: sector.share,
    amount: (validTotal * sector.share) / 100,
    color: sector.color,
  }));
}

export function computeProposalStats(proposals: ProposalItem[]) {
  const received = proposals.length;
  const examined = proposals.filter((p) => p.status !== 'Reçue').length;
  const retained = proposals.filter((p) => p.status === 'Retenue').length;
  return { received, examined, retained };
}

export function validateRatingInput(stars: number): { valid: boolean; error?: string } {
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
    return { valid: false, error: 'Choisissez une note entre 1 et 5.' };
  }
  return { valid: true };
}

export function validateProposalInput(text: string): { valid: boolean; error?: string } {
  const trimmed = text.trim();
  if (trimmed.length < 5) {
    return { valid: false, error: 'Veuillez décrire votre proposition (au moins 5 caractères).' };
  }
  return { valid: true };
}
