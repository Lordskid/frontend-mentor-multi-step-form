export type Plan = "Arcade" | "Advanced" | "Pro";

export type Billing = "monthly" | "yearly";

export type AddOn = "onlineService" | "largerStorage" | "customizableProfile";

export interface FormData {
  name: string;
  email: string;
  phone: string;
  plan: Plan | "";
  billing: Billing;
  addOns: AddOn[];
}
export interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}