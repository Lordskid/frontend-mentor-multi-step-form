import type { Dispatch, SetStateAction } from "react";
import type { AddOn, FormData } from "@/types/form";

interface AddOnsProps {
  formData: FormData;
  setFormData: Dispatch<SetStateAction<FormData>>;
}

const addOns: {
  name: AddOn;
  title: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
}[] = [
  {
    name: "onlineService",
    title: "Online service",
    description: "Access to multiplayer games",
    monthlyPrice: 1,
    yearlyPrice: 10,
  },
  {
    name: "largerStorage",
    title: "Larger storage",
    description: "Extra 1TB of cloud save",
    monthlyPrice: 2,
    yearlyPrice: 20,
  },
  {
    name: "customizableProfile",
    title: "Customizable profile",
    description: "Custom theme on your profile",
    monthlyPrice: 2,
    yearlyPrice: 20,
  },
];

export default function AddOns({ formData, setFormData }: AddOnsProps) {
  function toggleAddOn(addOn: AddOn) {
    const isSelected = formData.addOns.includes(addOn);

    setFormData({
      ...formData,
      addOns: isSelected
        ? formData.addOns.filter((item) => item !== addOn)
        : [...formData.addOns, addOn],
    });
  }

  return (
    <section className="w-full">
      <h2 className="text-primary-dark text-3xl font-bold">Pick add-ons</h2>

      <p className="text-text-muted mt-3 mb-8">
        Add-ons help enhance your gaming experience.
      </p>

      <div className="space-y-4">
        {addOns.map((addOn) => {
          const isSelected = formData.addOns.includes(addOn.name);

          return (
            <label
              key={addOn.name}
              className={`hover:border-primary flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition ${
                isSelected
                  ? "border-primary bg-surface-muted"
                  : "border-border bg-surface"
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => toggleAddOn(addOn.name)}
                className="accent-primary h-5 w-5"
              />

              <div className="flex-1">
                <h3 className="text-primary-dark font-bold">{addOn.title}</h3>

                <p className="text-text-muted mt-1 text-sm">
                  {addOn.description}
                </p>
              </div>

              <span className="text-primary text-sm">
                +$
                {formData.billing === "monthly"
                  ? addOn.monthlyPrice
                  : addOn.yearlyPrice}
                /{formData.billing === "monthly" ? "mo" : "yr"}
              </span>
            </label>
          );
        })}
      </div>
    </section>
  );
}
