export const TRIAL_DAYS = 7;

export const PLANS = [
  {
    name: "Básico",
    monthlyPrice: 99,
    description: "DRE, fluxo de caixa e relatórios com IA.",
    features: ["DRE e margens", "Fluxo de caixa projetado", "Relatórios com IA"],
    featured: false,
  },
  {
    name: "Plus",
    monthlyPrice: 149.9,
    description: "Tudo do Básico + Consultor-IA.",
    features: ["Tudo do Básico", "Consultor-IA"],
    featured: true,
  },
  {
    name: "Controle",
    monthlyPrice: 399.9,
    description: "Tudo do Plus + uma hora por mês com consultor financeiro.",
    features: ["Tudo do Plus", "1 hora/mês com consultor financeiro"],
    featured: false,
  },
] as const;

export function calculateMonthlyResult(revenue: number, costs: number, expenses: number) {
  const remaining = revenue - costs - expenses;

  return {
    remaining,
    margin: revenue > 0 ? (remaining / revenue) * 100 : 0,
  };
}

export function annualCharge(monthlyPrice: number) {
  return monthlyPrice * 10;
}

export function annualMonthlyEquivalent(monthlyPrice: number) {
  return annualCharge(monthlyPrice) / 12;
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}
