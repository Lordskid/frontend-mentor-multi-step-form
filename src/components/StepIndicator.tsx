interface StepIndicatorProps {
  currentStep: number;
}

const steps = [
  { number: 1, label: "YOUR INFO" },
  { number: 2, label: "SELECT PLAN" },
  { number: 3, label: "ADD-ONS" },
  { number: 4, label: "SUMMARY" },
];

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <aside className="bg-primary-dark flex gap-4 p-8 text-white md:min-h-full md:w-64 md:flex-col md:rounded-xl">
      {steps.map((step) => (
        <div key={step.number} className="flex items-center gap-4">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-bold ${
              currentStep === step.number
                ? "text-primary-dark border-blue-200 bg-blue-200"
                : "border-white text-white"
            }`}
          >
            {step.number}
          </span>

          <div className="hidden md:block">
            <p className="text-xs text-blue-200">STEP {step.number}</p>
            <p className="text-sm font-bold tracking-wider">{step.label}</p>
          </div>
        </div>
      ))}
    </aside>
  );
}
