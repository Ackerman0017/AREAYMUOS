/**
 * Financial & display formatting utilities for AREAYMUOS.
 * Uses Indian numbering conventions (en-IN) for INR prices, volumes, and Crores.
 */

export function formatINR(value, decimals = 2) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '—';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Number(value));
}

export function formatNumber(value, decimals = 2) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '—';
  }
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Number(value));
}

export function formatCrores(value, includeSymbol = true) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '—';
  }
  const num = Number(value);
  const abs = Math.abs(num);
  const prefix = num < 0 ? '-' : '';
  const symbol = includeSymbol ? '₹' : '';

  if (abs >= 100000) {
    return `${prefix}${symbol}${formatNumber(abs / 100000, 2)} L Cr`;
  }
  return `${prefix}${symbol}${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(abs)} Cr`;
}

export function formatCompactCrores(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '—';
  }
  const num = Number(value);
  const abs = Math.abs(num);
  const prefix = num < 0 ? '-' : '';
  if (abs >= 100000) {
    return `${prefix}₹${(abs / 100000).toFixed(2)}L Cr`;
  }
  if (abs >= 1000) {
    return `${prefix}₹${(abs / 1000).toFixed(1)}K Cr`;
  }
  return `${prefix}₹${abs.toFixed(0)} Cr`;
}

export function formatVolume(volume) {
  if (volume === null || volume === undefined || Number.isNaN(Number(volume))) {
    return '—';
  }
  const num = Number(volume);
  if (num >= 10000000) {
    return `${(num / 10000000).toFixed(2)} Cr`;
  }
  if (num >= 100000) {
    return `${(num / 100000).toFixed(2)} L`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)} K`;
  }
  return String(num);
}

export function formatPercent(value, showSign = true, decimals = 2) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '—';
  }
  const num = Number(value);
  const sign = showSign && num > 0 ? '+' : '';
  return `${sign}${num.toFixed(decimals)}%`;
}

export function formatSignedPoints(value, decimals = 2) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '—';
  }
  const num = Number(value);
  const sign = num > 0 ? '+' : '';
  return `${sign}${formatNumber(num, decimals)}`;
}

export function formatRatio(value, suffix = '') {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '—';
  }
  return `${Number(value).toFixed(2)}${suffix}`;
}

export function getMovementColor(value) {
  if (value > 0) return 'text-emerald-400';
  if (value < 0) return 'text-rose-400';
  return 'text-slate-400';
}

export function getMovementBg(value) {
  if (value > 0) return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
  if (value < 0) return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
  return 'bg-slate-500/10 text-slate-300 border-slate-500/20';
}
