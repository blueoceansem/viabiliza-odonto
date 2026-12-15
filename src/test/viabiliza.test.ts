import { describe, expect, it } from "vitest";

import {
  annualCharge,
  annualMonthlyEquivalent,
  calculateMonthlyResult,
  PLANS,
  TRIAL_DAYS,
} from "@/lib/viabiliza";

describe("Viabiliza offer rules", () => {
  it("keeps the seven-day free trial", () => {
    expect(TRIAL_DAYS).toBe(7);
  });

  it("keeps the three monthly plan prices from the approved copy", () => {
    expect(PLANS.map((plan) => [plan.name, plan.monthlyPrice])).toEqual([
      ["Básico", 99],
      ["Plus", 149.9],
      ["Controle", 399.9],
    ]);
  });

  it("charges annual plans for ten months, giving two months free", () => {
    expect(annualCharge(99)).toBe(990);
    expect(annualCharge(149.9)).toBe(1499);
    expect(annualCharge(399.9)).toBe(3999);
  });

  it("shows the annual price as an equivalent monthly amount", () => {
    expect(annualMonthlyEquivalent(99)).toBe(82.5);
    expect(annualMonthlyEquivalent(149.9)).toBeCloseTo(124.9166666667);
  });

  it("calculates the clinic's remaining amount and margin", () => {
    expect(calculateMonthlyResult(100000, 55000, 30000)).toEqual({
      remaining: 15000,
      margin: 15,
    });
  });

  it("shows a negative result when clinic costs exceed revenue", () => {
    expect(calculateMonthlyResult(80000, 60000, 30000)).toEqual({
      remaining: -10000,
      margin: -12.5,
    });
  });
});
