"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, MailCheck, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FieldShell } from "@/components/ui/FieldShell";
import { profile } from "@/data/profile";
import {
  inquiryTypeFromLabel,
  isApiConfigured,
  submitInquiry,
} from "@/lib/api";
import {
  buildInquiryMailto,
  validateInquiry,
  type InquiryErrors,
  type InquiryFields,
} from "@/lib/validation";
import { cn } from "@/lib/utils";

interface InquiryFormProps {
  defaultProject?: string;
  defaultProjectType?: string;
  compact?: boolean;
}

const projectTypes = [
  "Full-stack application",
  "Frontend / interface",
  "Django / API",
  "Project rescue",
  "Something else",
];

const timelines = ["Flexible", "1–2 months", "3–6 months", "Not sure"];

const inputClass =
  "w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/25 transition focus:border-accent/55 focus:outline-none focus:ring-2 focus:ring-accent/20";

type Status = "idle" | "draft" | "sending" | "sent" | "error";

export function InquiryForm({
  defaultProject,
  defaultProjectType = "Full-stack application",
  compact,
}: InquiryFormProps) {
  const [fields, setFields] = useState<InquiryFields>({
    name: "",
    email: "",
    company: "",
    projectType: defaultProjectType,
    timeline: "Flexible",
    message: defaultProject
      ? `I would like to talk about a project similar to ${defaultProject}.`
      : "",
    consent: false,
  });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [mailto, setMailto] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent" && successRef.current) {
      successRef.current.focus();
    }
  }, [status]);

  const update =
    (key: keyof InquiryFields) =>
    (
      event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      const value =
        event.target instanceof HTMLInputElement && event.target.type === "checkbox"
          ? event.target.checked
          : event.target.value;

      setFields((current) => ({ ...current, [key]: value }));
      setErrors((current) => ({ ...current, [key]: undefined }));
      setSubmitError(null);
      setStatus("idle");
    };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateInquiry(fields);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      return;
    }

    // Without a configured backend, keep the honest mailto-draft flow.
    if (!isApiConfigured) {
      setMailto(buildInquiryMailto(fields, profile.email, defaultProject));
      setStatus("draft");
      return;
    }

    setStatus("sending");
    setSubmitError(null);
    try {
      await submitInquiry({
        name: fields.name,
        email: fields.email,
        subject: fields.projectType || "New inquiry",
        message: [
          fields.message,
          fields.company ? `Company / project: ${fields.company}` : "",
          `Timeline: ${fields.timeline}`,
          `Project type: ${fields.projectType}`,
        ]
          .filter(Boolean)
          .join("\n\n"),
        inquiry_type: inquiryTypeFromLabel(fields.projectType),
      });
      setStatus("sent");
    } catch {
      setStatus("error");
      setSubmitError(
        "We couldn't save your inquiry just now. Please try again, or email directly.",
      );
    }
  };

  if (status === "sent") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className={cn(
          "rounded-2xl border border-emerald-300/25 bg-emerald-300/[0.055] p-5 outline-none sm:p-6",
          compact && "sm:p-5",
        )}
        aria-live="polite"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-300/25 bg-emerald-300/10 text-emerald-200">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-xl font-semibold text-white">
          Your inquiry was received.
        </h3>
        <p className="mt-2 max-w-md text-sm leading-6 text-white/60">
          Thanks for reaching out. Your message is saved and I&apos;ll reply to
          the email address you provided.
        </p>
        <Button
          type="button"
          variant="secondary"
          className="mt-5"
          onClick={() => setStatus("idle")}
        >
          Send another inquiry
        </Button>
      </div>
    );
  }

  if (status === "draft") {
    return (
      <div
        className={cn(
          "rounded-2xl border border-emerald-300/25 bg-emerald-300/[0.055] p-5 sm:p-6",
          compact && "sm:p-5",
        )}
        aria-live="polite"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-300/25 bg-emerald-300/10 text-emerald-200">
          <MailCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-xl font-semibold text-white">
          Your email draft is ready.
        </h3>
        <p className="mt-2 max-w-md text-sm leading-6 text-white/60">
          This build is not connected to the backend, so open the draft to send
          it from your email client, or use the direct address below.
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <a
            href={mailto}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-white transition hover:brightness-110"
          >
            Open email draft
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setStatus("idle");
              setMailto("");
            }}
          >
            Edit inquiry
          </Button>
        </div>
        <p className="mt-4 text-xs text-white/35">
          Direct email:{" "}
          <a
            href={`mailto:${profile.email}`}
            className="text-accent-soft underline-offset-4 hover:underline"
          >
            {profile.email}
          </a>
        </p>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn("space-y-4", compact && "space-y-3.5")}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <FieldShell label="Name" htmlFor="inquiry-name" error={errors.name}>
          <input
            id="inquiry-name"
            name="name"
            value={fields.name}
            onChange={update("name")}
            className={inputClass}
            placeholder="Your name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "inquiry-name-error" : undefined}
          />
        </FieldShell>

        <FieldShell label="Email" htmlFor="inquiry-email" error={errors.email}>
          <input
            id="inquiry-email"
            name="email"
            type="email"
            value={fields.email}
            onChange={update("email")}
            className={inputClass}
            placeholder="you@company.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "inquiry-email-error" : undefined}
          />
        </FieldShell>
      </div>

      <FieldShell
        label="Company"
        htmlFor="inquiry-company"
        optional
        error={errors.company}
      >
        <input
          id="inquiry-company"
          name="company"
          value={fields.company}
          onChange={update("company")}
          className={inputClass}
          placeholder="Company or project"
          autoComplete="organization"
        />
      </FieldShell>

      <div className="grid gap-4 sm:grid-cols-2">
        <FieldShell
          label="Project type"
          htmlFor="inquiry-type"
          error={errors.projectType}
        >
          <select
            id="inquiry-type"
            name="projectType"
            value={fields.projectType}
            onChange={update("projectType")}
            className={cn(inputClass, "appearance-none")}
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={errors.projectType ? "inquiry-type-error" : undefined}
          >
            {projectTypes.map((type) => (
              <option key={type} value={type} className="bg-panel text-white">
                {type}
              </option>
            ))}
          </select>
        </FieldShell>

        <FieldShell label="Timeline" htmlFor="inquiry-timeline" optional>
          <select
            id="inquiry-timeline"
            name="timeline"
            value={fields.timeline}
            onChange={update("timeline")}
            className={cn(inputClass, "appearance-none")}
          >
            {timelines.map((timeline) => (
              <option key={timeline} value={timeline} className="bg-panel text-white">
                {timeline}
              </option>
            ))}
          </select>
        </FieldShell>
      </div>

      <FieldShell
        label="What are you building?"
        htmlFor="inquiry-message"
        error={errors.message}
      >
        <textarea
          id="inquiry-message"
          name="message"
          value={fields.message}
          onChange={update("message")}
          rows={compact ? 4 : 5}
          className={cn(inputClass, "resize-y")}
          placeholder="A short note about the problem, the users, and what success looks like."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "inquiry-message-error" : undefined}
        />
      </FieldShell>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-white/50">
          <input
            type="checkbox"
            checked={fields.consent}
            onChange={update("consent")}
            className="mt-0.5 h-4 w-4 rounded border-line bg-white/[0.04] accent-[var(--accent)]"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "inquiry-consent-error" : undefined}
          />
          <span>I agree to be contacted about this inquiry.</span>
        </label>
        {errors.consent ? (
          <p id="inquiry-consent-error" className="mt-1.5 text-xs text-rose-300">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" className="w-full sm:w-auto" disabled={sending}>
          <Send className="h-4 w-4" aria-hidden="true" />
          {sending ? "Sending…" : isApiConfigured ? "Send inquiry" : "Prepare inquiry"}
        </Button>
        <p className="text-[0.68rem] leading-5 text-white/30">
          {isApiConfigured
            ? "Your message is saved securely and I reply by email."
            : "This build prepares a prefilled email draft; connect the backend to submit directly."}
        </p>
      </div>

      {status === "error" ? (
        <p
          className="flex items-center gap-2 rounded-xl border border-rose-300/20 bg-rose-300/[0.055] px-3 py-2.5 text-xs text-rose-200"
          role="alert"
        >
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          {submitError ?? "Check the highlighted fields and try again."}
        </p>
      ) : null}
    </form>
  );
}
