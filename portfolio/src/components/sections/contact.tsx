import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { contact, profile } from "~/content/site";
import type { Locale } from "~/content/site";
import { Section } from "~/components/ui/section";
import { cn } from "~/lib/cn";

type Status = "idle" | "sending" | "success" | "error";

export function Contact({ locale }: { locale: Locale }) {
  return (
    <Section
      id="contact"
      label={contact.label[locale]}
      title={
        <span className="inline-block motion-safe:transition-colors motion-safe:duration-500 hover:text-signal">
          {contact.title[locale]}
        </span>
      }
      intro={contact.intro[locale]}
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-16">
        <div>
          <dl className="border-line border-t">
            {contact.details.map((detail) => (
              <div key={detail.label.en} className="border-line flex flex-col gap-1 border-b py-4">
                <dt className="text-muted text-[0.62rem] font-semibold tracking-[0.16em] uppercase">
                  {detail.label[locale]}
                </dt>
                <dd className="text-sm">
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className="decoration-line hover:decoration-signal underline decoration-1 underline-offset-4"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    detail.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="border-line bg-surface mt-8 rounded-card border p-4">
            <p className="text-muted text-[0.62rem] font-semibold tracking-[0.16em] uppercase">
              {locale === "fr" ? "Disponibilité" : "Availability"}
            </p>
            <p className="mt-2 font-serif text-2xl leading-tight tracking-tight">
              {profile.availability[locale]}
            </p>
            <p className="text-muted mt-2 text-xs leading-5">
              {locale === "fr"
                ? "Pour les postes, mandats et collaborations. Réponse sous 48 h ouvrées."
                : "For roles, mandates and collaborations. Reply within two working days."}
            </p>
          </div>
        </div>

        <ContactForm locale={locale} />
      </div>
    </Section>
  );
}

function ContactForm({ locale }: { locale: Locale }) {
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");

  const schema = z.object({
    name: z.string().trim().min(1, contact.form.required[locale]),
    email: z.string().trim().email(contact.form.invalidEmail[locale]),
    message: z
      .string()
      .trim()
      .min(
        10,
        locale === "fr"
          ? "Décrivez votre projet en quelques mots."
          : "Tell me a little about the project.",
      ),
    website: z.string().max(0).optional(),
  });

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "", website: "" },
  });

  async function onSubmit(values: FormValues) {
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  const busy = isSubmitting || status === "sending";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border-line bg-raised rounded-card border p-6 md:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id={`${uid}-name`}
          label={contact.form.name[locale]}
          error={errors.name?.message}
          input={
            <input
              id={`${uid}-name`}
              autoComplete="name"
              className={inputClass}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${uid}-name-error` : undefined}
              {...register("name")}
            />
          }
          errorId={`${uid}-name-error`}
        />
        <Field
          id={`${uid}-email`}
          label={contact.form.email[locale]}
          error={errors.email?.message}
          input={
            <input
              id={`${uid}-email`}
              type="email"
              autoComplete="email"
              className={inputClass}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${uid}-email-error` : undefined}
              {...register("email")}
            />
          }
          errorId={`${uid}-email-error`}
        />
      </div>

      <div className="mt-6">
        <Field
          id={`${uid}-message`}
          label={contact.form.message[locale]}
          error={errors.message?.message}
          input={
            <textarea
              id={`${uid}-message`}
              rows={5}
              className={cn(inputClass, "min-h-32 resize-y py-3")}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? `${uid}-message-error` : undefined}
              {...register("message")}
            />
          }
          errorId={`${uid}-message-error`}
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute top-auto left-[-9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : null}
          {busy ? contact.form.sending[locale] : contact.form.submit[locale]}
          {!busy ? <ArrowUpRight className="size-3.5" aria-hidden="true" /> : null}
        </button>
        <p className="text-muted text-xs">
          {locale === "fr" ? "Ou écrivez directement à" : "Or email directly at"}{" "}
          <a
            href={`mailto:${profile.email}`}
            className="decoration-signal underline decoration-2 underline-offset-4"
          >
            {profile.email}
          </a>
        </p>
      </div>

      <div aria-live="polite" role="status" className="mt-4 min-h-5 text-sm">
        {status === "success" ? (
          <p className="text-signal">{contact.form.success[locale]}</p>
        ) : null}
        {status === "error" ? (
          <p className="text-red-600 dark:text-red-400">{contact.form.error[locale]}</p>
        ) : null}
      </div>
    </form>
  );
}

const inputClass =
  "w-full border-b border-line bg-transparent px-0 text-base text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-signal";

type FieldProps = {
  id: string;
  label: string;
  input: React.ReactNode;
  error?: string;
  errorId: string;
};

function Field({ id, label, input, error, errorId }: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-muted text-[0.62rem] font-semibold tracking-[0.16em] uppercase"
      >
        {label}
      </label>
      <div className="mt-2">{input}</div>
      {error ? (
        <p id={errorId} className="mt-2 text-xs text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}
