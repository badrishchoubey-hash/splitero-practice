"use client";

import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema, type LoginFormValues } from "@/schemas/auth.schema";

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    console.log("Login form data:", data);
  };

  return (
    <main className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      {/* Left Image and Content Section */}
      <section className="relative hidden min-h-screen overflow-hidden md:block">
        {/* Background Image */}
        <Image
          src="/images/retail-login-hero.webp"
          alt="Beautiful modern home"
          fill
          sizes="(max-width: 767px) 100vw, 50vw"
          className="scale-105 object-cover blur-sm"
          loading="eager"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/30" />

        {/* Full Section Content */}
        <div className="absolute inset-0 z-10 flex flex-col p-10 lg:p-14">
          {/* Logo */}
          <Link href="/" className="inline-block w-fit">
            <Image
              src="https://my.splitero.com/logo-white.svg"
              alt="Splitero"
              width={150}
              height={50}
              priority
              className="h-auto w-[150px] object-contain"
              unoptimized
            />
          </Link>

          {/* Main Content */}
          <div className="my-auto rounded-2xl border border-white/20 bg-white/10 p-8 text-center shadow-xl backdrop-blur-md lg:p-12">
            <h1 className="mb-5 text-4xl font-semibold text-white lg:text-5xl">
              Your home. Your possibilities.
            </h1>

            <p className="mx-auto max-w-lg text-base leading-relaxed text-white/90 lg:text-lg">
              Access your home equity and take the next step towards your
              financial goals.
            </p>
          </div>

          {/* Bottom Content */}
          <p className="text-sm text-white/70">
            © 2026 Splitero. All rights reserved.
          </p>
        </div>
      </section>

      {/* Right Login Section */}
      <section className="theme-surface flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <h2 className="theme-text mb-2 text-3xl font-semibold">
            Welcome back
          </h2>

          <p className="theme-text mb-8 text-sm opacity-70">
            Enter your email address to continue to your account.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-5"
          >
            <div>
              <label
                htmlFor="email"
                className="theme-text mb-2 block text-sm font-medium"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                {...register("email")}
                className={`theme-surface theme-text w-full rounded-lg border px-4 py-3 outline-none transition focus:ring-2 focus:ring-current ${
                  errors.email ? "border-red-500" : ""
                }`}
              />

              {errors.email && (
                <p
                  id="email-error"
                  role="alert"
                  className="mt-2 text-sm text-red-500"
                >
                  {errors.email.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="theme-primary w-full rounded-lg px-5 py-3 font-medium transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Please wait..." : "Continue"}
            </button>
          </form>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-current opacity-20" />

            <span className="theme-text text-sm opacity-60">
              New to Splitero?
            </span>

            <div className="h-px flex-1 bg-current opacity-20" />
          </div>

          <Link
            href="/register"
            className="theme-secondary block w-full rounded-lg px-5 py-3 text-center font-medium transition hover:opacity-90"
          >
            Create an account
          </Link>
        </div>
      </section>
    </main>
  );
}
