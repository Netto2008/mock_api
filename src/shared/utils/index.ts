/**
 * Shared Utils
 * 
 * Funções utilitárias reutilizáveis entre features.
 */

export const delay = async (ms = 0): Promise<void> => 
  new Promise((resolve) => setTimeout(resolve, ms));

export const formatDate = (date: Date, _format?: string): string => {
  return date.toISOString();
};

export const formatCurrency = (value: number, locale: string = 'pt-BR'): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

export const parseJSON = <T = any>(json: string, fallback?: T): T | null => {
  try {
    return JSON.parse(json);
  } catch {
    return fallback || null;
  }
};

export default {
  delay,
  formatDate,
  formatCurrency,
  parseJSON,
};
