import type { Dispatch, SetStateAction } from "react";
import type { FormData, FormErrors } from "@/types/form";

interface PersonalInfoProps {
  formData: FormData;
  setFormData: Dispatch<SetStateAction<FormData>>;
  errors: FormErrors;
}

export default function PersonalInfo({
  formData,
  setFormData,
  errors,
}: PersonalInfoProps) {
  return (
    <section className="w-full">
      <h2 className="text-primary-dark text-3xl font-bold">Personal info</h2>

      <p className="text-text-muted mt-3 mb-8">
        Please provide your name, email address, and phone number.
      </p>

      <form className="space-y-5">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="name"
              className="text-primary-dark text-sm font-medium"
            >
              Name
            </label>
            {errors.name && (
              <p className="text-danger text-sm font-bold">{errors.name}</p>
            )}
          </div>

          <input
            id="name"
            type="text"
            placeholder="e.g. Stephen King"
            value={formData.name}
            onChange={(event) =>
              setFormData({ ...formData, name: event.target.value })
            }
            className="border-border text-primary-dark placeholder:text-text-muted focus:border-primary w-full rounded-lg border px-4 py-3 font-medium outline-none"
          />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="email"
              className="text-primary-dark text-sm font-medium"
            >
              Email Address
            </label>
            {errors.email && (
              <p className="text-danger text-sm font-bold">{errors.email}</p>
            )}
          </div>

          <input
            id="email"
            type="email"
            placeholder="e.g. stephenking@lorem.com"
            value={formData.email}
            onChange={(event) =>
              setFormData({ ...formData, email: event.target.value })
            }
            className="border-border text-primary-dark placeholder:text-text-muted focus:border-primary w-full rounded-lg border px-4 py-3 font-medium outline-none"
          />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="phone"
              className="text-primary-dark text-sm font-medium"
            >
              Phone Number
            </label>
            {errors.phone && (
              <p className="text-danger text-sm font-bold">{errors.phone}</p>
            )}
          </div>

          <input
            id="phone"
            type="tel"
            placeholder="e.g. +1 234 567 890"
            value={formData.phone}
            onChange={(event) =>
              setFormData({ ...formData, phone: event.target.value })
            }
            className="border-border text-primary-dark placeholder:text-text-muted focus:border-primary w-full rounded-lg border px-4 py-3 font-medium outline-none"
          />
        </div>
      </form>
    </section>
  );
}
