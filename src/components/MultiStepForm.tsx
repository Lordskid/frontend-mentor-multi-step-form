"use client";
import StepIndicator from "@/components/StepIndicator";
import PlanSelection from "@/components/PlanSelection";
import PersonalInfo from "@/components/PersonalInfo";
import { useEffect, useState } from "react";
import type { FormData, FormErrors } from "@/types/form";
import AddOns from "@/components/AddOns";
import Summary from "@/components/Summary";
import ThankYou from "@/components/ThankYou";
const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  plan: "",
  billing: "monthly",
  addOns: [],
};

export default function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    const timeout = setTimeout(() => {
      const savedForm = localStorage.getItem("multiStepForm");

      if (savedForm) {
        const parsedForm = JSON.parse(savedForm);

        setFormData(parsedForm.formData);
        setCurrentStep(parsedForm.currentStep);
      }

      setIsLoaded(true);
    }, 0);

    return () => clearTimeout(timeout);
  }, []);
  useEffect(() => {
    if (!isLoaded || currentStep >= 5) return;

    const formState = {
      formData,
      currentStep,
    };

    localStorage.setItem("multiStepForm", JSON.stringify(formState));
  }, [formData, currentStep, isLoaded]);

  function validatePersonalInfo() {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "This field is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "This field is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "This field is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }
  function handleBack() {
    if (currentStep > 1 && currentStep <= 4) {
      setCurrentStep(currentStep - 1);
    }
  }
  function handleNext() {
    if (currentStep === 1) {
      if (validatePersonalInfo()) {
        setCurrentStep(2);
      }
      return;
    }

    if (currentStep === 2) {
      if (!formData.plan) {
        alert("Please select a plan");
        return;
      }

      setCurrentStep(3);
      return;
    }

    if (currentStep === 3) {
      setCurrentStep(4);
      return;
    }

    if (currentStep === 4) {
      localStorage.removeItem("multiStepForm");
      setCurrentStep(5);
    }
  }
  return (
    <main className="bg-background flex min-h-screen items-center justify-center px-4 py-8">
      <div className="bg-surface flex w-full max-w-5xl flex-col gap-6 rounded-2xl p-4 shadow-lg md:flex-row md:gap-10">
        <StepIndicator currentStep={currentStep} />

        <div className="flex flex-1 flex-col justify-between px-2 py-6 md:px-8 md:py-10">
          <div>
            {currentStep === 1 && (
              <PersonalInfo
                formData={formData}
                setFormData={setFormData}
                errors={errors}
              />
            )}

            {currentStep === 2 && (
              <PlanSelection formData={formData} setFormData={setFormData} />
            )}

            {currentStep === 3 && (
              <AddOns formData={formData} setFormData={setFormData} />
            )}

            {currentStep === 4 && (
              <Summary formData={formData} setCurrentStep={setCurrentStep} />
            )}

            {currentStep === 5 && <ThankYou />}
          </div>

          {currentStep < 5 && (
            <div className="mt-10 flex items-center justify-between">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="text-text-muted hover:text-primary-dark text-sm font-medium"
                >
                  Go Back
                </button>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={handleNext}
                className="bg-primary-dark hover:bg-primary rounded-lg px-6 py-3 text-sm font-medium text-white"
              >
                {currentStep === 4 ? "Confirm" : "Next Step"}
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
