import type { FormData, AddOn } from "@/types/form";

interface SummaryProps {
  formData: FormData;
  setCurrentStep: (step: number) => void;
}

const addOnPrices: Record<
  AddOn,
  { monthly: number; yearly: number; title: string }
> = {
  onlineService: {
    title: "Online service",
    monthly: 1,
    yearly: 10,
  },
  largerStorage: {
    title: "Larger storage",
    monthly: 2,
    yearly: 20,
  },
  customizableProfile: {
    title: "Customizable profile",
    monthly: 2,
    yearly: 20,
  },
};

const planPrices = {
  Arcade: { monthly: 9, yearly: 90 },
  Advanced: { monthly: 12, yearly: 120 },
  Pro: { monthly: 15, yearly: 150 },
};

export default function Summary({ formData, setCurrentStep }: SummaryProps) {
  const billing = formData.billing;

  const planPrice = formData.plan ? planPrices[formData.plan][billing] : 0;

  const selectedAddOns = formData.addOns.map((addOn) => ({
    ...addOnPrices[addOn],
    name: addOn,
  }));

  const addOnsTotal = selectedAddOns.reduce(
    (total, addOn) => total + addOn[billing],
    0,
  );

  const total = planPrice + addOnsTotal;

  return (
    <section className="w-full">
      <h2 className="text-primary-dark text-3xl font-bold">Finishing up</h2>

      <p className="text-text-muted mt-3 mb-8">
        Double-check everything looks OK before confirming.
      </p>

      <div className="bg-surface-muted rounded-lg p-5">
        <div className="border-border flex items-center justify-between border-b pb-4">
          <div>
            <h3 className="text-primary-dark font-bold">
              {formData.plan} ({billing === "monthly" ? "Monthly" : "Yearly"})
            </h3>

            <button
              type="button"
              onClick={() => setCurrentStep(2)}
              className="text-text-muted hover:text-primary mt-1 text-sm underline"
            >
              Change
            </button>
          </div>

          <p className="text-primary-dark font-bold">
            ${planPrice}/{billing === "monthly" ? "mo" : "yr"}
          </p>
        </div>

        <div className="space-y-4 pt-4">
          {selectedAddOns.map((addOn) => (
            <div key={addOn.name} className="flex items-center justify-between">
              <p className="text-text-muted text-sm">{addOn.title}</p>

              <p className="text-primary-dark text-sm">
                +${addOn[billing]}/{billing === "monthly" ? "mo" : "yr"}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between p-5">
        <p className="text-text-muted text-sm">
          Total (per {billing === "monthly" ? "month" : "year"})
        </p>

        <p className="text-primary text-xl font-bold">
          ${total}/{billing === "monthly" ? "mo" : "yr"}
        </p>
      </div>
    </section>
  );
}
