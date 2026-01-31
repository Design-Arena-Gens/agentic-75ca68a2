"use client";

import { Employee, PayrollBreakdown, formatCurrency } from "@/lib/payroll";
import { CalendarDays, FileText } from "lucide-react";

type Props = {
  employee: Employee;
  breakdown: PayrollBreakdown;
  periodLabel: string;
};

export function PayrollBreakdownCard({ employee, breakdown, periodLabel }: Props) {
  return (
    <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <header className="flex flex-col gap-1 border-b border-slate-100 pb-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wide text-emerald-500">
              Bulletin de paie - {periodLabel}
            </p>
            <h2 className="text-2xl font-semibold text-slate-900">
              {employee.fullName}
            </h2>
            <p className="text-sm text-slate-500">{employee.position}</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-600">
            <FileText className="size-4" />
            Net à payer: <span>{formatCurrency(breakdown.netSalary)}</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="size-3" />
            Embauche: {new Date(employee.hireDate).toLocaleDateString("fr-DZ")}
          </span>
          <span>Ancienneté: {employee.seniorityYears} an{employee.seniorityYears > 1 ? "s" : ""}</span>
          <span>Personnes à charge: {employee.dependents}</span>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 p-4">
          <h3 className="mb-3 text-sm font-semibold text-slate-600">
            Rémunérations
          </h3>
          <dl className="space-y-3 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <dt>Salaire de base</dt>
              <dd className="font-medium text-slate-800">
                {formatCurrency(employee.baseSalary)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Prime d&apos;ancienneté</dt>
              <dd className="font-medium text-slate-800">
                {formatCurrency(breakdown.seniorityBonus)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Indemnités (total)</dt>
              <dd className="font-medium text-slate-800">
                {formatCurrency(breakdown.totalAllowances)}
              </dd>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-2 text-sm font-semibold text-slate-900">
              <dt>Salaire brut</dt>
              <dd>{formatCurrency(breakdown.grossSalary)}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <h3 className="mb-3 text-sm font-semibold text-slate-600">
            Retenues employé
          </h3>
          <dl className="space-y-3 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <dt>CNAS (9%)</dt>
              <dd className="font-medium text-slate-800">
                {formatCurrency(breakdown.employeeContributions.cnas)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Retraite (7%)</dt>
              <dd className="font-medium text-slate-800">
                {formatCurrency(breakdown.employeeContributions.retirement)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Chômage (0,5%)</dt>
              <dd className="font-medium text-slate-800">
                {formatCurrency(breakdown.employeeContributions.unemployment)}
              </dd>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-sm font-semibold text-slate-900">
              <dt>Retenues totales</dt>
              <dd>{formatCurrency(breakdown.employeeContributions.total)}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 p-4">
          <h3 className="mb-3 text-sm font-semibold text-slate-600">
            Charges employeur
          </h3>
          <dl className="space-y-3 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <dt>CNAS (26%)</dt>
              <dd className="font-medium text-slate-800">
                {formatCurrency(breakdown.employerContributions.cnas)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Retraite (11,5%)</dt>
              <dd className="font-medium text-slate-800">
                {formatCurrency(breakdown.employerContributions.retirement)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Chômage (1%)</dt>
              <dd className="font-medium text-slate-800">
                {formatCurrency(breakdown.employerContributions.unemployment)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Accidents du travail</dt>
              <dd className="font-medium text-slate-800">
                {formatCurrency(breakdown.employerContributions.workAccident)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Formation professionnelle</dt>
              <dd className="font-medium text-slate-800">
                {formatCurrency(breakdown.employerContributions.training)}
              </dd>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-sm font-semibold text-slate-900">
              <dt>Charges totales</dt>
              <dd>{formatCurrency(breakdown.employerContributions.total)}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-slate-100 p-4">
          <h3 className="mb-3 text-sm font-semibold text-slate-600">
            Net à payer
          </h3>
          <dl className="space-y-3 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <dt>Revenu imposable</dt>
              <dd className="font-medium text-slate-800">
                {formatCurrency(breakdown.taxableIncome)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>IRG</dt>
              <dd className="font-medium text-rose-600">
                {formatCurrency(breakdown.incomeTax)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Allocation familiale</dt>
              <dd className="font-medium text-emerald-600">
                {formatCurrency(breakdown.familyAllowance)}
              </dd>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-base font-semibold text-slate-900">
              <dt>Net à payer</dt>
              <dd>{formatCurrency(breakdown.netSalary)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
