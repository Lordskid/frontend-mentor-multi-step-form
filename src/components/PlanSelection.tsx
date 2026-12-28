import type { Dispatch, SetStateAction } from "react";
import type { FormData, Plan } from "@/types/form";

interface PlanSelectionProps {
  formData: FormData;
  setFormData: Dispatch<SetStateAction<FormData>>;
}

const plans: {
  name: Plan;
  monthlyPrice: number;
  yearlyPrice: number;
  icon: string;
}[] = [
  { name: "Arcade", monthlyPrice: 9, yearlyPrice: 90, icon: "🎮" },
  { name: "Advanced", monthlyPrice: 12, yearlyPrice: 120, icon: "🎯" },
  { name: "Pro", monthlyPrice: 15, yearlyPrice: 150, icon: "🎲" },
];

export default function PlanSelection({
  formData,
  setFormData,
}: PlanSelectionProps) {
  return (
    <section className="w-full">
      <h2 className="text-primary-dark text-3xl font-bold">Select your plan</h2>

      <p className="text-text-muted mt-3 mb-8">
        You have the option of monthly or yearly billing.
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <button
            key={plan.name}
            type="button"
            onClick={() => setFormData({ ...formData, plan: plan.name })}
            className={`hover:border-primary flex items-start gap-4 rounded-lg border p-5 text-left transition ${
              formData.plan === plan.name
                ? "border-primary bg-surface-muted"
                : "border-border bg-surface"
            }`}
          >
            <span className="text-3xl">{plan.icon}</span>

            <div>
              <h3 className="text-primary-dark font-bold">{plan.name}</h3>

              <p className="text-text-muted mt-1 text-sm">
                $
                {formData.billing === "monthly"
                  ? plan.monthlyPrice
                  : plan.yearlyPrice}
                /{formData.billing === "monthly" ? "mo" : "yr"}
              </p>

              {formData.billing === "yearly" && (
                <p className="text-primary-dark mt-1 text-xs font-medium">
                  2 months free
                </p>
              )}
            </div>
          </button>
        ))}
      </div>

      <div className="bg-surface-muted mt-8 flex items-center justify-center gap-6 rounded-lg p-4">
        <span
          className={`text-sm font-bold ${
            formData.billing === "monthly"
              ? "text-primary-dark"
              : "text-text-muted"
          }`}
        >
          Monthly
        </span>

        <button
          type="button"
          aria-label="Toggle billing frequency"
          onClick={() =>
            setFormData({
              ...formData,
              billing: formData.billing === "monthly" ? "yearly" : "monthly",
            })
          }
          className="bg-primary-dark relative h-6 w-11 rounded-full"
        >
          <span
            className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
              formData.billing === "yearly" ? "left-6" : "left-1"
            }`}
          />
        </button>

        <span
          className={`text-sm font-bold ${
            formData.billing === "yearly"
              ? "text-primary-dark"
              : "text-text-muted"
          }`}
        >
          Yearly
        </span>
      </div>
    </section>
  );
}
