"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Mail, Phone, MessageCircle } from "lucide-react";

import { contactProjectTypes } from "@/data/contact";
import { useSettings } from "@/components/app/SettingsProvider";
import { whatsappLink } from "@/lib/utils";
import { tx } from "@/lib/content/store";

function trackLead(formName: string) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", {
      form_name: formName,
      page_location: window.location.href,
    });
  }
}

function generateVerificationCode() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

export default function ContactForm() {
  const contactDetails = useSettings();
  const [projectType, setProjectType] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [userCode, setUserCode] = useState("");
  const [honeypot, setHoneypot] = useState("");
  // An offer button links here as /contact?offer=CODE
  const [offer, setOffer] = useState("");
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("offer") ?? "";
    if (/^[A-Za-z0-9_-]{1,24}$/.test(code)) setOffer(code.toUpperCase());
  }, []);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    setVerificationCode(generateVerificationCode());
  }, [formKey]);

  const refreshCode = () => {
    setUserCode("");
    setError("");
    setFormKey((current) => current + 1);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setSuccess(false);

    /*
     * Honeypot protection
     */
    if (honeypot.trim() !== "") {
      return;
    }

    /*
     * Project type validation
     */
    if (!projectType) {
      setError("Please select what you need.");
      return;
    }

    /*
     * Verification code validation
     */
    if (userCode.trim() !== verificationCode) {
      setError("The verification code is incorrect. Please try again.");

      refreshCode();
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const message = String(formData.get("message") || "").trim();

    /*
     * Required field validation
     */
    if (!name || !email || !phone || !message) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          company,
          phone,

          // Existing API expects "service"
          service: projectType,

          message,

          // Existing API expects this field
          verificationCode: userCode,

          // Existing API honeypot field
          website: honeypot,

          // Code from an offer button (/contact?offer=CODE)
          offer,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message || "Unable to send your enquiry right now.",
        );
      }
      trackLead("contact_page_form");
      setSuccess(true);
      setError("");

      /*
       * Reset form fields after successful submission.
       */
      form.reset();
      setProjectType("");
      setUserCode("");

      /*
       * Generate a fresh verification code.
       */
      setFormKey((current) => current + 1);
    } catch (error) {
      console.error("Contact form error:", error);

      setSuccess(false);

      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="project-form" className="bg-bg text-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          {/* LEFT */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <span className="text-caption font-semibold text-muted">
                {tx("contact/ContactForm#start-a-project", "Start a Project")}
              </span>
            </div>

            <h2 className="type-title mt-6 max-w-lg">
              {tx("contact/ContactForm#tell-us-what-you-re-building", "Tell us what you're building.")}
            </h2>

            <p className="mt-5 max-w-md text-sm leading-6 text-muted sm:text-base sm:leading-7">
              {tx("contact/ContactForm#give-us-a-little-context-about-your-proj", "Give us a little context about your project. You don't need everything figured out yet — we can shape the direction together.")}
            </p>

            {/* Contact Details */}
            <div className="mt-8 border-t border-line pt-6">
              <p className="text-caption font-semibold text-muted">
                {tx("contact/ContactForm#prefer-to-reach-us-directly", "Prefer to reach us directly?")}
              </p>

              <div className="mt-5 space-y-4">
                {/* Email */}
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="group flex items-center gap-3"
                >
                  <span className="flex h-9 w-9 items-center justify-center border border-line transition-colors duration-300 group-hover:border-muted rounded-field">
                    <Mail size={15} strokeWidth={1.5} />
                  </span>

                  <span className="text-sm text-muted transition-colors duration-300 group-hover:text-ink">
                    {contactDetails.email}
                  </span>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${contactDetails.phone.replace(/\s/g, "")}`}
                  className="group flex items-center gap-3"
                >
                  <span className="flex h-9 w-9 items-center justify-center border border-line transition-colors duration-300 group-hover:border-muted rounded-field">
                    <Phone size={15} strokeWidth={1.5} />
                  </span>

                  <span className="text-sm text-muted transition-colors duration-300 group-hover:text-ink">
                    {contactDetails.phone}
                  </span>
                </a>

                {/* WhatsApp */}
                <a
                  href={whatsappLink(contactDetails.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3"
                >
                  <span className="flex h-9 w-9 items-center justify-center border border-line transition-colors duration-300 group-hover:border-muted rounded-field">
                    <MessageCircle size={15} strokeWidth={1.5} />
                  </span>

                  <span className="text-sm text-muted transition-colors duration-300 group-hover:text-ink">
                    {contactDetails.whatsapp}
                  </span>
                </a>
              </div>
            </div>

            {/* Trust Points */}
            <div className="mt-8 space-y-3 border-t border-line pt-6">
              <div className="flex items-center gap-3">
                <Check size={15} strokeWidth={2} className="text-ink" />

                <span className="text-xs text-muted">
                  {tx("contact/ContactForm#no-fixed-package-required", "No fixed package required")}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Check size={15} strokeWidth={2} className="text-ink" />

                <span className="text-xs text-muted">
                  {tx("contact/ContactForm#built-around-your-requirements", "Built around your requirements")}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Check size={15} strokeWidth={2} className="text-ink" />

                <span className="text-xs text-muted">
                  {tx("contact/ContactForm#clear-next-steps-after-enquiry", "Clear next steps after enquiry")}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="border-t border-line pt-8"
          >
            {/* Honeypot */}
            <div
              aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
            >
              <label htmlFor="website">{tx("contact/ContactForm#website", "Website")}</label>

              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />
            </div>

            {/* Name + Email */}
            <div className="grid gap-8 sm:grid-cols-2">
              <label className="block">
                <span className="text-caption font-semibold text-muted">
                  {tx("contact/ContactForm#your-name", "Your name")}
                </span>

                <input
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                  className="mt-3 w-full border-b border-line bg-transparent px-0 py-3 text-base outline-none transition-colors placeholder:text-muted focus:border-brand"
                />
              </label>

              <label className="block">
                <span className="text-caption font-semibold text-muted">
                  {tx("contact/ContactForm#email", "Email")}
                </span>

                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="mt-3 w-full border-b border-line bg-transparent px-0 py-3 text-base outline-none transition-colors placeholder:text-muted focus:border-brand"
                />
              </label>
            </div>

            {/* Company + Phone */}
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <label className="block">
                <span className="text-caption font-semibold text-muted">
                  {tx("contact/ContactForm#company", "Company")}
                </span>

                <input
                  type="text"
                  name="company"
                  autoComplete="organization"
                  placeholder="Company or organization"
                  className="mt-3 w-full border-b border-line bg-transparent px-0 py-3 text-base outline-none transition-colors placeholder:text-muted focus:border-brand"
                />
              </label>

              <label className="block">
                <span className="text-caption font-semibold text-muted">
                  {tx("contact/ContactForm#phone", "Phone")}
                </span>

                <input
                  type="tel"
                  name="phone"
                  required
                  autoComplete="tel"
                  placeholder="+91 XXXXX XXXXX"
                  className="mt-3 w-full border-b border-line bg-transparent px-0 py-3 text-base outline-none transition-colors placeholder:text-muted focus:border-brand"
                />
              </label>
            </div>

            {/* Project Type */}
            <div className="mt-10">
              <span className="text-caption font-semibold text-muted">
                {tx("contact/ContactForm#what-do-you-need", "What do you need?")}
              </span>

              <div className="mt-4 flex flex-wrap gap-2">
                {contactProjectTypes.map((type) => {
                  const active = projectType === type.id;

                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setProjectType(type.id)}
                      className={`border px-4 py-2.5 text-xs font-medium transition-all duration-300 rounded-full ${
                        active
                          ? "border-bg/20 bg-ink text-bg"
                          : "border-line bg-surface text-muted hover:border-muted hover:text-ink"
                      }`}
                    >
                      {type.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {offer && (
              <div className="mt-10 flex items-center justify-between gap-3 rounded-card border border-dashed border-brand bg-brand-soft px-4 py-3 text-sm">
                <span>
                  Offer applied: <b className="font-mono">{offer}</b>
                </span>
                <button type="button" onClick={() => setOffer("")} className="min-h-9 cursor-pointer font-semibold text-brand">
                  Remove
                </button>
              </div>
            )}

            {/* Message */}
            <label className="mt-10 block">
              <span className="text-caption font-semibold text-muted">
                {tx("contact/ContactForm#tell-us-about-the-project", "Tell us about the project")}
              </span>

              <textarea
                name="message"
                rows={4}
                required
                placeholder="What are you looking to build?"
                className="mt-3 w-full resize-none border-b border-line bg-transparent px-0 py-3 text-base outline-none transition-colors placeholder:text-muted focus:border-brand"
              />
            </label>

            {/* Verification */}
            <div className="mt-10 border-t border-line pt-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
                <div className="shrink-0">
                  <span className="text-caption font-semibold text-muted">
                    {tx("contact/ContactForm#enter-code", "Enter code")}
                  </span>

                  <div className="mt-3 flex h-12 items-center border border-line bg-surface px-5 rounded-card">
                    <span className="select-none text-lg font-semibold text-muted">
                      {verificationCode}
                    </span>
                  </div>
                </div>

                <label className="block flex-1">
                  <span className="text-caption font-semibold text-muted">
                    {tx("contact/ContactForm#verification-code", "Verification code")}
                  </span>

                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    required
                    autoComplete="off"
                    value={userCode}
                    onChange={(event) =>
                      setUserCode(event.target.value.replace(/\D/g, ""))
                    }
                    placeholder="Enter the 4-digit code"
                    className="mt-3 w-full border-b border-line bg-transparent px-0 py-3 text-base outline-none transition-colors placeholder:text-muted focus:border-brand"
                  />
                </label>
              </div>

              <button
                type="button"
                onClick={refreshCode}
                className="mt-3 text-caption font-medium text-muted transition-colors hover:text-brand"
              >
                {tx("contact/ContactForm#generate-another-code", "Generate another code")}
              </button>
            </div>

            {/* Error */}
            {error && (
              <div className="mt-6 rounded-field border border-line bg-surface px-4 py-3">
                <p className="text-xs text-muted">{error}</p>
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="mt-6 flex items-center gap-3 rounded-field border border-line bg-surface px-4 py-3">
                <Check size={16} className="shrink-0 text-ink" />

                <p className="text-xs text-ink">
                  {tx("contact/ContactForm#your-enquiry-has-been-sent-successfully", "Your enquiry has been sent successfully. We'll get back to you soon.")}
                </p>
              </div>
            )}

            {/* Submit */}
            <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-caption leading-5 text-muted">
                {tx("contact/ContactForm#we-ll-use-your-details-only-to-respond-t", "We'll use your details only to respond to your enquiry.")}
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="group inline-flex shrink-0 items-center justify-center gap-3 bg-brand px-6 py-3.5 text-sm font-medium text-on-brand transition-all duration-300 hover:-translate-y-1 hover:bg-brand disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 rounded-full"
              >
                {submitting ? "Sending..." : "Send enquiry"}

                {!submitting && (
                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
