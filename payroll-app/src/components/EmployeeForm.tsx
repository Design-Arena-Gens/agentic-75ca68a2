"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Employee, buildEmptyEmployee } from "@/lib/payroll";

type Props = {
  onCreate: (employee: Employee) => void;
};

const NUMBER_FIELDS: (keyof Employee)[] = [
  "baseSalary",
  "seniorityYears",
  "dependents",
  "transportAllowance",
  "mealAllowance",
  "housingAllowance",
  "otherAllowance",
] ;

export function EmployeeForm({ onCreate }: Props) {
  const [form, setForm] = useState<Employee>(() => buildEmptyEmployee());

  const handleChange = (key: keyof Employee, value: string) => {
    if (NUMBER_FIELDS.includes(key)) {
      setForm((current) => ({ ...current, [key]: Number(value) || 0 }));
    } else {
      setForm((current) => ({ ...current, [key]: value }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.fullName || !form.position || !form.hireDate || form.baseSalary <= 0) {
      return;
    }
    onCreate(form);
    setForm(buildEmptyEmployee());
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <header className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Nouvel employé
          </h2>
          <p className="text-sm text-slate-500">
            Renseignez les informations pour calculer la paie.
          </p>
        </div>
      </header>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            Nom complet
          </label>
          <input
            required
            value={form.fullName}
            onChange={(event) => handleChange("fullName", event.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
            placeholder="Ex. Kamel Bensekou"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            Poste
          </label>
          <input
            required
            value={form.position}
            onChange={(event) => handleChange("position", event.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
            placeholder="Ex. Responsable RH"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            Date d&apos;embauche
          </label>
          <input
            required
            type="date"
            value={form.hireDate}
            onChange={(event) => handleChange("hireDate", event.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            Ancienneté (années)
          </label>
          <input
            min={0}
            type="number"
            value={form.seniorityYears}
            onChange={(event) => handleChange("seniorityYears", event.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            Salaire de base (DZD)
          </label>
          <input
            required
            min={0}
            type="number"
            value={form.baseSalary}
            onChange={(event) => handleChange("baseSalary", event.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            Personnes à charge
          </label>
          <input
            min={0}
            type="number"
            value={form.dependents}
            onChange={(event) => handleChange("dependents", event.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            Prime de transport (DZD)
          </label>
          <input
            min={0}
            type="number"
            value={form.transportAllowance}
            onChange={(event) => handleChange("transportAllowance", event.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            Prime panier (DZD)
          </label>
          <input
            min={0}
            type="number"
            value={form.mealAllowance}
            onChange={(event) => handleChange("mealAllowance", event.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            Indemnité logement (DZD)
          </label>
          <input
            min={0}
            type="number"
            value={form.housingAllowance}
            onChange={(event) => handleChange("housingAllowance", event.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
          />
        </div>
        <div className="flex flex-col gap-1 md:col-span-2">
          <label className="text-sm font-medium text-slate-700">
            Autres indemnités (DZD)
          </label>
          <input
            min={0}
            type="number"
            value={form.otherAllowance}
            onChange={(event) => handleChange("otherAllowance", event.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
          />
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2"
          >
            <Plus className="size-4" />
            Ajouter l&apos;employé
          </button>
        </div>
      </form>
    </section>
  );
}
