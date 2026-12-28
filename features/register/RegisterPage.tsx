"use client";

import { useState, type ReactNode } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "@/components/ui/Button";
import {
  registerSchema,
  type RegisterFormValues,
} from "@/schemas/register.schema";

const steps = [
  { title: "Your details", description: "How can we reach you?" },
  { title: "Property address", description: "Where is your home?" },
  { title: "About your home", description: "A few details about the property." },
  { title: "Secure your account", description: "Create a password to finish." },
];

const stepFields: FieldPath<RegisterFormValues>[][] = [
  ["firstName", "lastName", "email", "phone"],
  ["streetAddress", "city", "state", "zipCode"],
  ["propertyType", "estimatedValue"],
  ["password", "confirmPassword"],
];

const inputClassName =
  "theme-surface theme-text w-full rounded-lg border px-4 py-3 outline-none transition placeholder:opacity-50 focus:border-[var(--color-focus)] focus:ring-2 focus:ring-[var(--color-focus)]";

type FieldProps = {
  id: FieldPath<RegisterFormValues>;
  label: string;
  error?: string;
  children: ReactNode;
};

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="theme-text mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export default function RegisterPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const {
    register,
    trigger,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      streetAddress: "",
      city: "",
      state: "",
      zipCode: "",
      propertyType: "",
      estimatedValue: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onNext = async () => {
    const isValid = await trigger(stepFields[currentStep]);
    if (isValid) setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
  };

  const onSubmit = async (_values: RegisterFormValues) => {
    // Connect this step to the registration service when authentication is ready.
    setIsComplete(true);
  };

  const errorFor = (field: FieldPath<RegisterFormValues>) =>
    errors[field]?.message?.toString();

  return (
    <main className="theme-text min-h-[calc(100vh-4rem)] px-4 py-10 sm:px-6 lg:py-16">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-16">
        <aside aria-label="Registration progress" className="md:py-2">
          <ol className="flex md:flex-col">
            {steps.map((step, index) => {
              const isComplete = index < currentStep;
              const isCurrent = index === currentStep;

              return (
                <li
                  key={step.title}
                  aria-current={isCurrent ? "step" : undefined}
                  className="relative flex flex-1 flex-col items-center md:min-h-24 md:flex-row md:items-start md:gap-4 md:flex-none"
                >
                  {index < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-1/2 top-4 h-0.5 w-full md:left-4 md:top-8 md:h-[calc(100%-1rem)] md:w-0.5 ${
                        isComplete ? "bg-[var(--color-primary)]" : "bg-[var(--color-border)]"
                      }`}
                    />
                  )}
                  <span
                    className={`relative z-10 grid size-8 shrink-0 place-items-center rounded-full border-2 text-sm font-semibold transition ${
                      isCurrent
                        ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-primary-text)]"
                        : isComplete
                          ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-primary-text)]"
                          : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)]"
                    }`}
                  >
                    {isComplete ? "✓" : index + 1}
                  </span>
                  <span className="sr-only md:not-sr-only md:pt-0.5">
                    <span className={`hidden text-sm font-semibold md:block ${isCurrent ? "theme-text" : "theme-muted"}`}>
                      {step.title}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
          <p className="theme-muted mt-5 text-center text-xs md:hidden">
            Step {currentStep + 1} of {steps.length}
          </p>
        </aside>

        <section className="theme-surface rounded-2xl border p-6 shadow-xl sm:p-9">
          <div className="mb-8">
            <p className="theme-primary-text mb-2 text-sm font-semibold uppercase tracking-[0.16em]">
              Create your account
            </p>
            <h1 className="theme-text text-3xl font-semibold sm:text-4xl">
              {steps[currentStep].title}
            </h1>
            <p className="theme-muted mt-3">{steps[currentStep].description}</p>
          </div>

          {isComplete ? (
            <div role="status" className="rounded-xl border border-[var(--color-border)] bg-[var(--color-secondary)] p-6">
              <h2 className="theme-text text-xl font-semibold">Your details are ready</h2>
              <p className="theme-muted mt-2 text-sm">
                The registration steps are complete. Account creation will be available once this form is connected to the registration service.
              </p>
            </div>
          ) : <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {currentStep === 0 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="firstName" label="First name" error={errorFor("firstName")}>
                  <input id="firstName" autoComplete="given-name" className={inputClassName} {...register("firstName")} />
                </Field>
                <Field id="lastName" label="Last name" error={errorFor("lastName")}>
                  <input id="lastName" autoComplete="family-name" className={inputClassName} {...register("lastName")} />
                </Field>
                <Field id="email" label="Email address" error={errorFor("email")}>
                  <input id="email" type="email" autoComplete="email" placeholder="you@example.com" className={inputClassName} {...register("email")} />
                </Field>
                <Field id="phone" label="Phone number" error={errorFor("phone")}>
                  <input id="phone" type="tel" autoComplete="tel" placeholder="(555) 555-5555" className={inputClassName} {...register("phone")} />
                </Field>
              </div>
            )}

            {currentStep === 1 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field id="streetAddress" label="Street address" error={errorFor("streetAddress")}>
                    <input id="streetAddress" autoComplete="street-address" placeholder="123 Main Street" className={inputClassName} {...register("streetAddress")} />
                  </Field>
                </div>
                <Field id="city" label="City" error={errorFor("city")}>
                  <input id="city" autoComplete="address-level2" className={inputClassName} {...register("city")} />
                </Field>
                <Field id="state" label="State / Province" error={errorFor("state")}>
                  <input id="state" autoComplete="address-level1" className={inputClassName} {...register("state")} />
                </Field>
                <Field id="zipCode" label="ZIP / Postal code" error={errorFor("zipCode")}>
                  <input id="zipCode" autoComplete="postal-code" className={inputClassName} {...register("zipCode")} />
                </Field>
              </div>
            )}

            {currentStep === 2 && (
              <div className="grid gap-5">
                <Field id="propertyType" label="Property type" error={errorFor("propertyType")}>
                  <select id="propertyType" className={inputClassName} {...register("propertyType")}>
                    <option value="">Select property type</option>
                    <option value="single-family">Single-family home</option>
                    <option value="condo">Condominium</option>
                    <option value="townhouse">Townhouse</option>
                    <option value="multi-family">Multi-family home</option>
                  </select>
                </Field>
                <Field id="estimatedValue" label="Estimated home value" error={errorFor("estimatedValue")}>
                  <select id="estimatedValue" className={inputClassName} {...register("estimatedValue")}>
                    <option value="">Select an estimated value</option>
                    <option value="under-250k">Under $250,000</option>
                    <option value="250k-500k">$250,000–$500,000</option>
                    <option value="500k-750k">$500,000–$750,000</option>
                    <option value="750k-plus">$750,000+</option>
                  </select>
                </Field>
              </div>
            )}

            {currentStep === 3 && (
              <div className="grid gap-5">
                <Field id="password" label="Password" error={errorFor("password")}>
                  <input id="password" type="password" autoComplete="new-password" className={inputClassName} {...register("password")} />
                </Field>
                <Field id="confirmPassword" label="Confirm password" error={errorFor("confirmPassword")}>
                  <input id="confirmPassword" type="password" autoComplete="new-password" className={inputClassName} {...register("confirmPassword")} />
                </Field>
                <p className="theme-muted text-sm">Use at least 8 characters for your password.</p>
              </div>
            )}

            <div className="mt-9 flex items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6">
              {currentStep > 0 ? (
                <Button type="button" variant="surface" onClick={() => setCurrentStep((step) => step - 1)} className="border px-5 py-3">
                  Back
                </Button>
              ) : <span />}

              {currentStep < steps.length - 1 ? (
                <Button type="button" onClick={onNext} className="px-7 py-3">
                  Continue
                </Button>
              ) : (
                <Button type="submit" disabled={isSubmitting} className="px-7 py-3 disabled:cursor-not-allowed disabled:opacity-60">
                  {isSubmitting ? "Creating account..." : "Create account"}
                </Button>
              )}
            </div>
          </form>}
        </section>
      </div>
    </main>
  );
}
