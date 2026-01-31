"use client";

import { PayrollBreakdown, formatCurrency } from "@/lib/payroll";
import { Users2 } from "lucide-react";

type Props = {
  periodLabel: string;
  totals: PayrollBreakdown[];
};

export function PayrollTotals({ periodLabel, totals }: Props) {
  if (totals.length === 0) {
    return null;
  }

  const aggregates = totals.reduce(
    (acc, current) => {
      acc.gross += current.grossSalary;
      acc.net += current.netSalary;
      acc.employeeContributions += current.employeeContributions.total;
      acc.employerContributions += current.employerContributions.total;
      acc.tax += current.incomeTax;
      return acc;
    },
    {
      gross: 0,
      net: 0,
      employeeContributions: 0,
      employerContributions: 0,
      tax: 0,
    },
  );

  return (
    <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-emerald-600 via-emerald-500 to-emerald-600 p-6 text-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/20 pb-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-white/80">
            Masse salariale - {periodLabel}
          </p>
          <h2 className="text-2xl font-semibold">
            {formatCurrency(aggregates.net)}
          </h2>
          <p className="text-sm text-white/80">
            Net global à verser pour {totals.length} employé
            {totals.length > 1 ? "s" : ""}.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-medium">
          <Users2 className="size-4" />
          {totals.length}{" "}
          {totals.length > 1 ? "collaborateurs" : "collaborateur"}
        </div>
      </div>
      <dl className="mt-4 grid gap-4 text-sm md:grid-cols-2 lg:grid-cols-4">
        <div>
          <dt className="text-white/70">Salaire brut total</dt>
          <dd className="text-lg font-semibold">
            {formatCurrency(aggregates.gross)}
          </dd>
        </div>
        <div>
          <dt className="text-white/70">Retenues employé</dt>
          <dd className="text-lg font-semibold">
            {formatCurrency(aggregates.employeeContributions)}
          </dd>
        </div>
        <div>
          <dt className="text-white/70">IRG total</dt>
          <dd className="text-lg font-semibold">
            {formatCurrency(aggregates.tax)}
          </dd>
        </div>
        <div>
          <dt className="text-white/70">Charges patronales</dt>
          <dd className="text-lg font-semibold">
            {formatCurrency(aggregates.employerContributions)}
          </dd>
        </div>
      </dl>
    </section>
  );
}
