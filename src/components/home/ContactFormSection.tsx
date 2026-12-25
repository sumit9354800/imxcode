"use client";

import { useSettings } from "@/components/app/SettingsProvider";
import SmartImage from "@/components/images/SmartImage";
import { FormEvent, useEffect, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { tx } from "@/lib/content/store";

function trackLead(formName: string) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", {
      form_name: formName,
      page_location: window.location.href,
    });
  }
}

function generateCode() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

export default function ContactFormSection() {
  const settings = useSettings();
  const [code, setCode] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    verificationCode: "",
    website: "",
  });

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const [error, setError] = useState("");

  // An offer button links to /contact?offer=CODE
  const [offer, setOffer] = useState("");

  useEffect(() => {
    setCode(generateCode());
    const fromLink = new URLSearchParams(window.location.search).get("offer") ?? "";
    if (/^[A-Za-z0-9_-]{1,24}$/.test(fromLink)) setOffer(fromLink.toUpperCase());
  }, []);

  function refreshCode() {
    setCode(generateCode());

    setFormData((prev) => ({
      ...prev,
      verificationCode: "",
    }));

    setError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    /*
     * Honeypot
     */
    if (formData.website) {
      return;
    }

    /*
     * Verification
     */
    if (!code || formData.verificationCode !== code) {
      setError("Verification code is incorrect.");
      refreshCode();
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData, offer }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to submit the form.");
      }
      trackLead("homepage_contact_form");
      setStatus("success");

      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
        verificationCode: "",
        website: "",
      });

      setCode(generateCode());
    } catch (error) {
      setStatus("error");

      setError(
        error instanceof Error ? error.message : "Unable to submit the form.",
      );
    }
  }

  /*
   * =============================================================
   * SUCCESS STATE
   * =============================================================
   */

  if (status === "success") {
    return (
      <section className="relative overflow-hidden bg-bg text-ink">
        {/* Background */}
        

        

        <div className="relative mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 xl:px-16">
          <div className="mx-auto max-w-3xl">
            <div
              className="relative overflow-hidden rounded-card border border-line bg-surface p-8 text-center shadow-soft sm:p-14"
            >
              {/* Olive top line */}
              <div className="absolute left-0 right-0 top-0 h-[2px] bg-line" />

              <SmartImage slot="stateSuccess" alt="" reveal={false} sizes="160px" className="mx-auto w-40 rounded-card" />
              <CheckCircle2 className="mx-auto mt-5 h-7 w-7 text-ink" strokeWidth={1.5} aria-hidden="true" />

              <p className="mt-7 text-caption text-muted">
                {tx("home/ContactFormSection#transmission-received", "Transmission received")}
              </p>

              <h2 className="type-title mt-4">
                {tx("home/ContactFormSection#thanks-for", "Thanks for")}
                <span className="block text-muted">{tx("home/ContactFormSection#reaching-out", "reaching out.")}</span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base">
                {tx("home/ContactFormSection#we-have-received-your-enquiry-and-will-g", "We have received your enquiry and will get back to you soon.")}
              </p>

              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setError("");
                  setCode(generateCode());
                }}
                className="mt-8 inline-flex h-11 items-center gap-3 rounded-full bg-brand px-5 text-sm font-medium !text-on-brand transition-all duration-300 hover:bg-ink"
              >
                {tx("home/ContactFormSection#send-another-enquiry", "Send another enquiry")}
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-bg text-ink"
    >
      {/* =========================================================
          BACKGROUND
      ========================================================== */}

      

      

      {/* Technical grid */}
      

      {/* =========================================================
          CONTENT
      ========================================================== */}

      <div
        className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16"
      >
        {/* Top meta */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-line" />

            <span className="text-caption font-medium text-muted">
              {tx("home/ContactFormSection#start-a-project", "Start a project")}
            </span>
          </div>

          <span className="hidden text-caption text-muted sm:block">
            {tx("home/ContactFormSection#imx-contact-001", "IMX / CONTACT / 001")}
          </span>
        </div>

        {/* =======================================================
            MAIN GRID
        ======================================================== */}

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16">
          {/* =====================================================
              LEFT / PROJECT INTAKE CORE
          ====================================================== */}

          <div className="lg:sticky lg:top-24">
            <h2
              className="type-title max-w-xl"
            >
              {tx("home/ContactFormSection#let-s-build", "Let's build")}
              <span className="block text-muted">{tx("home/ContactFormSection#something", "something")}</span>
              {tx("home/ContactFormSection#great", "great.")}
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {tx("home/ContactFormSection#tell-us-what-you-are-building-what-you-n", "Tell us what you are building, what you need help with, or simply share your idea. We'll take it from there.")}
            </p>

            {/* =================================================
                3D CORE
            ================================================== */}
            <div className="relative mt-8 hidden sm:block lg:mt-10">
              <div className="relative overflow-hidden rounded-card border border-line bg-surface p-6">
                {/* Technical background */}
                

                {/* Ambient glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-bg blur-3xl"
                />

                <div className="relative">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <span className="text-caption text-muted">
                      {tx("home/ContactFormSection#contact-direct", "Contact / Direct")}
                    </span>

                    <span className="text-caption text-muted">
                      {tx("home/ContactFormSection#imx-001", "IMX / 001")}
                    </span>
                  </div>

                  {/* Contact channels */}
                  <div className="mt-6 grid gap-3">
                    {/* Email */}
                    <a
                      href={`mailto:${settings.email}`}
                      className="group flex items-center justify-between rounded-field border border-line bg-bg px-4 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-muted hover:shadow-soft"
                    >
                      <div>
                        <span className="text-caption text-muted">
                          {tx("home/ContactFormSection#email", "Email")}
                        </span>

                        <p className="mt-1 text-sm font-medium text-ink">
                          {settings.email}
                        </p>
                      </div>

                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-sm text-muted transition-all duration-300 group-hover:border-muted group-hover:bg-ink group-hover:text-bg"
                      >
                        ↗
                      </span>
                    </a>

                    {/* Phone */}
                    <a
                      href={`tel:${settings.phone.replace(/\s/g, "")}`}
                      className="group flex items-center justify-between rounded-field border border-line bg-bg px-4 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-muted hover:shadow-soft"
                    >
                      <div>
                        <span className="text-caption text-muted">
                          {tx("home/ContactFormSection#phone", "Phone")}
                        </span>

                        <p className="mt-1 text-sm font-medium text-ink">
                          {settings.phone}
                        </p>
                      </div>

                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-sm text-muted transition-all duration-300 group-hover:border-muted group-hover:bg-ink group-hover:text-bg"
                      >
                        ↗
                      </span>
                    </a>
                  </div>

                  {/* Footer */}
                  <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                    <span className="text-caption text-muted">
                      {tx("home/ContactFormSection#direct-communication", "Direct communication")}
                    </span>

                    <span className="text-caption text-muted">
                      {tx("home/ContactFormSection#available", "Available")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Mobile technical metadata */}
            <div className="mt-8 grid grid-cols-2 gap-2 sm:hidden">
              <div className="rounded-field border border-line bg-surface p-3">
                <p className="text-caption text-muted">
                  {tx("home/ContactFormSection#process", "Process")}
                </p>
                <p className="mt-2 text-xs font-medium">{tx("home/ContactFormSection#strategy-build", "Strategy → Build")}</p>
              </div>

              <div className="rounded-field border border-line bg-surface p-3">
                <p className="text-caption text-muted">
                  {tx("home/ContactFormSection#response", "Response")}
                </p>
                <p className="mt-2 text-xs font-medium">{tx("home/ContactFormSection#project-review", "Project review")}</p>
              </div>
            </div>
          </div>

          {/* =====================================================
              FORM
          ====================================================== */}

          <form
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-card border border-line bg-surface p-5 shadow-soft sm:p-7 lg:p-9"
          >
            {/* Top accent */}
            <div className="absolute left-0 right-0 top-0 h-[2px] bg-line" />

            {/* Form header */}
            <div className="mb-7 flex items-center justify-between border-b border-line pb-5">
              <div>
                <p className="text-caption text-muted">
                  {tx("home/ContactFormSection#project-intake", "Project intake")}
                </p>

                <p className="mt-1 text-xs text-muted">
                  {tx("home/ContactFormSection#tell-us-about-your-project", "Tell us about your project.")}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-muted" />

                <span className="text-caption text-muted">
                  {tx("home/ContactFormSection#secure", "Secure")}
                </span>
              </div>
            </div>

            {/* Name + Email */}
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-caption font-medium text-muted"
                >
                  {tx("home/ContactFormSection#name", "Name")}
                </label>

                <input
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      name: event.target.value,
                    })
                  }
                  className="h-12 w-full rounded-field border border-line bg-bg px-4 text-sm text-ink outline-none transition-all duration-300 placeholder:text-muted focus:border-brand focus:bg-bg focus:shadow-soft"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-caption font-medium text-muted"
                >
                  {tx("home/ContactFormSection#email-2", "Email")}
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      email: event.target.value,
                    })
                  }
                  className="h-12 w-full rounded-field border border-line bg-bg px-4 text-sm text-ink outline-none transition-all duration-300 placeholder:text-muted focus:border-brand focus:bg-bg focus:shadow-soft"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {/* Phone + Service */}
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-caption font-medium text-muted"
                >
                  {tx("home/ContactFormSection#phone-2", "Phone")}
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      phone: event.target.value,
                    })
                  }
                  className="h-12 w-full rounded-field border border-line bg-bg px-4 text-sm text-ink outline-none transition-all duration-300 placeholder:text-muted focus:border-brand focus:bg-bg focus:shadow-soft"
                  placeholder="+91 98765 43210"
                />
              </div>

              {/* Service */}
              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block text-caption font-medium text-muted"
                >
                  {tx("home/ContactFormSection#service", "Service")}
                </label>

                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      service: event.target.value,
                    })
                  }
                  className="h-12 w-full rounded-field border border-line bg-bg px-4 text-sm text-ink outline-none transition-all duration-300 focus:border-brand focus:bg-bg focus:shadow-soft"
                >
                  <option value="">{tx("home/ContactFormSection#select-a-service", "Select a service")}</option>
                  <option value="Web Development">{tx("home/ContactFormSection#web-development", "Web Development")}</option>
                  <option value="Web Applications">{tx("home/ContactFormSection#web-applications", "Web Applications")}</option>
                  <option value="E-commerce">{tx("home/ContactFormSection#e-commerce", "E-commerce")}</option>
                  <option value="UI/UX Design">{tx("home/ContactFormSection#ui-ux-design", "UI/UX Design")}</option>
                  <option value="Branding">{tx("home/ContactFormSection#branding", "Branding")}</option>
                  <option value="Graphic Design">{tx("home/ContactFormSection#graphic-design", "Graphic Design")}</option>
                  <option value="Video Editing">{tx("home/ContactFormSection#video-editing", "Video Editing")}</option>
                  <option value="Motion Graphics">{tx("home/ContactFormSection#motion-graphics", "Motion Graphics")}</option>
                  <option value="SEO & Digital Growth">
                    {tx("home/ContactFormSection#seo-and-digital-growth", "SEO & Digital Growth")}
                  </option>
                  <option value="Website Maintenance">
                    {tx("home/ContactFormSection#website-maintenance", "Website Maintenance")}
                  </option>
                  <option value="Other">{tx("home/ContactFormSection#other", "Other")}</option>
                </select>
              </div>
            </div>

            {offer && (
              <div className="mt-5 flex items-center justify-between gap-3 rounded-card border border-dashed border-brand bg-brand-soft px-4 py-3 text-sm">
                <span>
                  Offer applied: <b className="font-mono">{offer}</b>
                </span>
                <button type="button" onClick={() => setOffer("")} className="min-h-9 cursor-pointer font-semibold text-brand">
                  Remove
                </button>
              </div>
            )}

            {/* Message */}
            <div className="mt-5">
              <label
                htmlFor="message"
                className="mb-2 block text-caption font-medium text-muted"
              >
                {tx("home/ContactFormSection#project-details", "Project details")}
              </label>

              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={(event) =>
                  setFormData({
                    ...formData,
                    message: event.target.value,
                  })
                }
                className="min-h-[130px] w-full resize-none rounded-field border border-line bg-bg p-4 text-sm leading-6 text-ink outline-none transition-all duration-300 placeholder:text-muted focus:border-brand focus:bg-bg focus:shadow-soft"
                placeholder="Tell us about your project..."
              />
            </div>

            {/* Honeypot */}
            <div
              aria-hidden="true"
              className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
            >
              <label htmlFor="website">{tx("home/ContactFormSection#website", "Website")}</label>

              <input
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={(event) =>
                  setFormData({
                    ...formData,
                    website: event.target.value,
                  })
                }
              />
            </div>

            {/* Verification */}
            <div className="mt-5 rounded-card border border-line bg-bg p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={13} className="text-ink" />

                    <p className="text-caption font-medium text-muted">
                      {tx("home/ContactFormSection#verification", "Verification")}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center gap-3">
                    <span
                      className="select-none rounded-field border border-on-brand/30 bg-brand px-4 py-2 text-lg font-semibold !text-on-brand"
                      aria-live="polite"
                    >
                      {code || "----"}
                    </span>

                    <button
                      type="button"
                      onClick={refreshCode}
                      className="inline-flex items-center gap-1.5 text-caption font-medium !text-muted transition-colors hover:!text-brand"
                    >
                      <RefreshCw size={11} />
                      {tx("home/ContactFormSection#refresh", "Refresh")}
                    </button>
                  </div>
                </div>

                <input
                  id="verificationCode"
                  name="verificationCode"
                  required
                  inputMode="numeric"
                  maxLength={4}
                  value={formData.verificationCode}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      verificationCode: event.target.value.replace(/\D/g, ""),
                    })
                  }
                  className="h-11 w-full rounded-field border border-line bg-surface px-4 text-sm text-ink outline-none placeholder:text-muted transition-all focus:border-brand sm:max-w-[180px]"
                  placeholder="Enter code"
                />
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="mt-4 rounded-field border border-red-200 bg-red-50 px-4 py-3">
                <p role="alert" className="text-xs font-medium text-red-600">
                  {error}
                </p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={status === "loading" || !code}
              className="group mt-5 inline-flex h-13 w-full items-center justify-center gap-3 rounded-full bg-brand px-6 text-sm font-medium !text-on-brand shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="!text-on-brand">
                {status === "loading" ? "Sending..." : "Send enquiry"}
              </span>

              {status !== "loading" && (
                <ArrowUpRight
                  className="h-4 w-4 !text-on-brand transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              )}
            </button>

            {/* Footer */}
            <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
              <p className="text-caption text-muted">
                {tx("home/ContactFormSection#imx-secure-intake", "IMX / Secure intake")}
              </p>

              <p className="text-caption text-muted">
                {tx("home/ContactFormSection#technology-design-creative", "Technology · Design · Creative")}
              </p>
            </div>
          </form>
        </div>

        {/* =======================================================
            BOTTOM
        ======================================================== */}

        <div className="mt-10 flex items-center justify-between border-t border-line pt-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-line" />

            <p className="text-caption text-muted">
              {tx("home/ContactFormSection#start-with-an-idea", "Start with an idea")}
            </p>
          </div>

          <span className="text-caption text-muted">
            {tx("home/ContactFormSection#contact-001", "CONTACT / 001")}
          </span>
        </div>
      </div>
    </section>
  );
}
