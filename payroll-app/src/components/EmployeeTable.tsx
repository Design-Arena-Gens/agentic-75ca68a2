"use client";

import { Employee, formatCurrency } from "@/lib/payroll";
import { Trash2 } from "lucide-react";
import clsx from "clsx";

type Props = {
  employees: Employee[];
  selectedId: string | null;
  onSelect: (employeeId: string) => void;
  onRemove: (employeeId: string) => void;
};

export function EmployeeTable({ employees, selectedId, onSelect, onRemove }: Props) {
  if (employees.length === 0) {
    return (
      <section className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
        <h2 className="mb-2 text-lg font-semibold text-slate-700">
          Aucun employé enregistré
        </h2>
        <p className="text-sm text-slate-500">
          Ajoutez un employé pour générer la paie du mois.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <header className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Employés
          </h2>
          <p className="text-sm text-slate-500">
            Sélectionnez un employé pour afficher le bulletin détaillé.
          </p>
        </div>
      </header>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-6 py-3">Nom</th>
              <th className="px-6 py-3">Poste</th>
              <th className="px-6 py-3">Salaire de base</th>
              <th className="px-6 py-3">Ancienneté</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {employees.map((employee) => (
              <tr
                key={employee.id}
                className={clsx(
                  "cursor-pointer transition hover:bg-emerald-50/60",
                  selectedId === employee.id && "bg-emerald-50",
                )}
                onClick={() => onSelect(employee.id)}
              >
                <td className="px-6 py-4 font-medium text-slate-800">
                  {employee.fullName}
                </td>
                <td className="px-6 py-4 text-slate-500">{employee.position}</td>
                <td className="px-6 py-4 text-slate-600">
                  {formatCurrency(employee.baseSalary)}
                </td>
                <td className="px-6 py-4 text-slate-600">
                  {employee.seniorityYears} an{employee.seniorityYears > 1 ? "s" : ""}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onRemove(employee.id);
                    }}
                    className="inline-flex items-center justify-center rounded-full border border-transparent p-2 text-slate-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500"
                    aria-label={`Supprimer ${employee.fullName}`}
                  >
                    <Trash2 className="size-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
