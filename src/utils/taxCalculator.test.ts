import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SECTOR_ALLOCATIONS,
  KEY_FIGURES_2025,
  INDICATORS_2025,
  EXPECTED_RESULTS_2025,
} from '../data/pacteData';
import {
  calculateTaxBreakdown,
  formatCurrency,
  computeProposalStats,
  validateRatingInput,
  validateProposalInput,
} from './taxCalculator';

test('PDF 2025 sector shares sum strictly to 100 (30 + 10 + 15 + 45)', () => {
  const totalShare = SECTOR_ALLOCATIONS.reduce((acc, s) => acc + s.share, 0);
  assert.equal(totalShare, 100);
  assert.deepEqual(
    SECTOR_ALLOCATIONS.map((s) => s.share),
    [30, 10, 15, 45]
  );
});

test('KEY_FIGURES_2025 contains official 2025 PDF figures without bracket placeholders', () => {
  assert.equal(KEY_FIGURES_2025.contribution.value, '295 Md DH');
  assert.match(KEY_FIGURES_2025.contribution.description, /21 DH/);
  assert.equal(KEY_FIGURES_2025.investissement.value, 'Pour 100 DH');
  assert.match(KEY_FIGURES_2025.investissement.description, /30 école, 10 santé, 15 routes et transports, 45 autres/);
  assert.match(KEY_FIGURES_2025.impact.description, /12 400/);
  assert.match(KEY_FIGURES_2025.impact.description, /27 000/);
  assert.match(KEY_FIGURES_2025.impact.description, /48 000/);
});

test('INDICATORS_2025 and EXPECTED_RESULTS_2025 contain exact PDF targets', () => {
  assert.deepEqual(
    INDICATORS_2025.map((i) => i.objective),
    ['100 %', '75 %', '30 jours', '500 examinées sous 30 jours']
  );
  assert.deepEqual(
    EXPECTED_RESULTS_2025.map((r) => r.target),
    ['+15 %', '100 % en 2025', '+5 points', '70 % sur 3 ans']
  );
});

test('calculateTaxBreakdown computes exact 2025 sector amounts for 10 000 DH', () => {
  const breakdown = calculateTaxBreakdown(10000, SECTOR_ALLOCATIONS);
  assert.deepEqual(
    breakdown.map((b) => b.amount),
    [3000, 1000, 1500, 4500]
  );
});

test('calculateTaxBreakdown handles invalid or negative inputs safely', () => {
  const negative = calculateTaxBreakdown(-500, SECTOR_ALLOCATIONS);
  assert.deepEqual(
    negative.map((b) => b.amount),
    [0, 0, 0, 0]
  );
  const nanVal = calculateTaxBreakdown('abc', SECTOR_ALLOCATIONS);
  assert.deepEqual(
    nanVal.map((b) => b.amount),
    [0, 0, 0, 0]
  );
});

test('formatCurrency formats integer amounts with DH default', () => {
  assert.equal(formatCurrency(3600).replace(/\s/g, ' '), '3 600 DH');
  assert.equal(formatCurrency(1200, 'MAD').replace(/\s/g, ' '), '1 200 MAD');
});

test('computeProposalStats counts received, examined, and retained', () => {
  const stats = computeProposalStats([
    { id: '1', theme: 'A', text: 'Test 1', status: 'Reçue', ts: 1 },
    { id: '2', theme: 'B', text: 'Test 2', status: 'Examinée', ts: 2 },
    { id: '3', theme: 'C', text: 'Test 3', status: 'Retenue', ts: 3 },
  ]);
  assert.deepEqual(stats, { received: 3, examined: 2, retained: 1 });
});

test('validation rejects empty rating and short proposal text', () => {
  assert.equal(validateRatingInput(0).valid, false);
  assert.equal(validateRatingInput(4).valid, true);
  assert.equal(validateProposalInput('  ').valid, false);
  assert.equal(validateProposalInput('Améliorer le portail').valid, true);
});
