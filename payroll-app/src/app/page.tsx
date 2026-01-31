"use client";

import { Fragment, useMemo, useState } from "react";
import { EmployeeForm } from "@/components/EmployeeForm";
import { EmployeeTable } from "@/components/EmployeeTable";
import { PayrollBreakdownCard } from "@/components/PayrollBreakdownCard";
import { PayrollTotals } from "@/components/PayrollTotals";
import { Employee, calculatePayroll } from "@/lib/payroll";

const MONTHS = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
];

const seedEmployees: Employee[] = [
  {
    id: "emp-1",
    fullName: "Nour El Houda Amrani",
    position: "Comptable senior",
    hireDate: "2018-03-12",
    baseSalary: 85000,
    seniorityYears: 6,
    dependents: 2,
    transportAllowance: 4000,
    mealAllowance: 6500,
    housingAllowance: 9000,
    otherAllowance: 2000,
  },
  {
    id: "emp-2",
    fullName: "Yacine Belkacem",
    position: "Technicien maintenance",
    hireDate: "2020-09-01",
    baseSalary: 61000,
    seniorityYears: 3,
    dependents: 1,
    transportAllowance: 3500,
    mealAllowance: 5200,
    housingAllowance: 0,
    otherAllowance: 1800,
  },
  {
    id: "emp-3",
    fullName: "Imane Kherbache",
    position: "Chargée RH",
    hireDate: "2016-01-18",
    baseSalary: 92000,
    seniorityYears: 8,
    dependents: 0,
    transportAllowance: 4500,
    mealAllowance: 6800,
    housingAllowance: 12000,
    otherAllowance: 5000,
  },
];

export default function Home() {
  const now = useMemo(() => new Date(), []);
  const [period, setPeriod] = useState({
    month: now.getMonth(),
    year: now.getFullYear(),
  });

  const [employees, setEmployees] = useState<Employee[]>(seedEmployees);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(
    seedEmployees[0]?.id ?? null,
  );

  const periodLabel = useMemo(() => {
    return `${MONTHS[period.month]} ${period.year}`;
  }, [period.month, period.year]);

  const entries = useMemo(() => {
    return employees.map((employee) => ({
      employee,
      breakdown: calculatePayroll(employee),
    }));
  }, [employees]);

  const totals = entries.map((entry) => entry.breakdown);

  const selectedEntry = entries.find(
    (entry) => entry.employee.id === selectedEmployeeId,
  );

  return (
    <div className="min-h-screen bg-slate-100 py-12">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 md:px-8">
        <header className="flex flex-col gap-4 rounded-3xl bg-gradient-to-br from-emerald-700 via-emerald-600 to-emerald-700 p-8 text-white shadow-lg md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-wide text-emerald-100/80">
              Paie Algérie
            </p>
            <h1 className="text-3xl font-semibold leading-tight">
              Gestion de la paie mensuelle
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-emerald-100/90">
              Suivez la masse salariale, les retenues sociales (CNAS, retraite,
              chômage) et le net à payer selon les règles applicables en Algérie.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-white/20 px-4 py-3 text-sm font-medium backdrop-blur">
            <label className="flex items-center gap-2">
              <span>Mois</span>
              <select
                value={period.month}
                onChange={(event) =>
                  setPeriod((current) => ({
                    ...current,
                    month: Number(event.target.value),
                  }))
                }
                className="rounded-lg border border-white/30 bg-white/10 px-2 py-1 text-white outline-none"
              >
                {MONTHS.map((month, index) => (
                  <option key={month} value={index} className="text-slate-900">
                    {month}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2">
              <span>Année</span>
              <input
                type="number"
                value={period.year}
                onChange={(event) =>
                  setPeriod((current) => ({
                    ...current,
                    year: Number(event.target.value),
                  }))
                }
                className="w-24 rounded-lg border border-white/30 bg-white/10 px-2 py-1 text-white outline-none"
              />
            </label>
          </div>
        </header>

        <PayrollTotals periodLabel={periodLabel} totals={totals} />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_minmax(0,_0.9fr)]">
          <div className="space-y-6">
            <EmployeeForm
              onCreate={(employee) => {
                setEmployees((current) => [...current, employee]);
                setSelectedEmployeeId(employee.id);
              }}
            />
            <EmployeeTable
              employees={employees}
              selectedId={selectedEmployeeId}
              onSelect={setSelectedEmployeeId}
              onRemove={(id) => {
                setEmployees((current) => {
                  const updated = current.filter((item) => item.id !== id);
                  if (selectedEmployeeId === id) {
                    setSelectedEmployeeId(updated[0]?.id ?? null);
                  }
                  return updated;
                });
              }}
            />
          </div>
          <div className="space-y-6">
            {selectedEntry ? (
              <PayrollBreakdownCard
                employee={selectedEntry.employee}
                breakdown={selectedEntry.breakdown}
                periodLabel={periodLabel}
              />
            ) : (
              <section className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 text-center">
                <h2 className="text-lg font-semibold text-slate-700">
                  Sélectionnez un employé
                </h2>
                <p className="mt-2 max-w-sm text-sm text-slate-500">
                  Les détails du bulletin de paie s&apos;afficheront ici dès que vous
                  aurez choisi un employé dans la liste.
                </p>
              </section>
            )}
          </div>
        </div>

        <section className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm lg:grid-cols-3">
          {[
            {
              title: "Rappels réglementaires",
              items: [
                "Taux CNAS salarié : 9% | Taux employeur : 26%",
                "Retraite salarié : 7% | Retraite employeur : 11,5%",
                "Assurance chômage : 0,5% salarié | 1% employeur",
              ],
            },
            {
              title: "Allocations familiales",
              items: [
                "Plafonnées à 5 enfants au taux de 600 DZD par enfant",
                "Versement en supplément net, non soumis à l'IRG",
              ],
            },
            {
              title: "Bonnes pratiques",
              items: [
                "Archivez chaque bulletin signé et visé par l'employé",
                "Déclarez les charges sociales mensuellement sur la plateforme CNAS",
                "Planifiez une revue trimestrielle des éléments variables",
              ],
            },
          ].map((section) => (
            <Fragment key={section.title}>
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  {section.title}
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed">
                  {section.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </Fragment>
          ))}
        </section>
      </main>
    </div>
  );
}
