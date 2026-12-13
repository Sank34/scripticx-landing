"use client";

import { useState, type FormEvent } from "react";

import Link from "@/components/LocalizedLink";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactContent, contactDepartments, type ContactDepartment } from "@/config/contact";
import type { SiteLocale } from "@/config/languages";
import { links } from "@/config/links";

const departments = Object.keys(contactDepartments) as ContactDepartment[];

type Submission =
  | { status: "idle" | "sending" | "failed" | "rateLimited" }
  | { status: "sent"; reference?: string };

export function ContactForm({ locale, quote }: { locale: SiteLocale; quote: boolean }) {
  const content = contactContent[locale];
  const [submission, setSubmission] = useState<Submission>({ status: "idle" });
  const sending = submission.status === "sending";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    setSubmission({ status: "sending" });

    try {
      const response = await fetch(links.contactApi, {
        method: "POST",
        credentials: "omit",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.get("name"),
          email: fields.get("email"),
          topic: quote ? "website_quote" : fields.get("department"),
          description: fields.get("message"),
          locale,
        }),
      });

      if (!response.ok) {
        setSubmission({ status: response.status === 429 ? "rateLimited" : "failed" });
        return;
      }

      const result = await response.json() as { submitted?: boolean; reference?: string };
      if (result.submitted !== true) {
        setSubmission({ status: "failed" });
        return;
      }

      form.reset();
      setSubmission({ status: "sent", reference: result.reference });
    } catch {
      setSubmission({ status: "failed" });
    }
  }

  return (
    <section aria-labelledby="contact-form-heading" className="min-w-0 rounded-2xl border bg-card p-5 shadow-[6px_7px_0_var(--marker)] sm:p-8">
      <h2 id="contact-form-heading" className="text-balance text-2xl font-semibold tracking-tight">
        {quote ? content.quoteForm : content.form}
      </h2>
      {quote && <p className="mt-2 text-sm leading-6 text-muted-foreground">{content.quoteIntro}</p>}

      <form className="mt-6 space-y-5" onSubmit={submit}>
        <fieldset disabled={sending} className="grid min-w-0 gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              {content.name}
              <Input name="name" autoComplete="name" required minLength={2} maxLength={80} className="h-11" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              {content.email}
              <Input name="email" type="email" autoComplete="email" required maxLength={254} className="h-11" />
            </label>
          </div>

          {!quote && (
            <label className="grid gap-2 text-sm font-medium">
              {content.topic}
              <select
                name="department"
                defaultValue="general_inquiry"
                className="min-h-11 w-full rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:text-sm"
              >
                {departments.map((department) => (
                  <option key={department} value={department}>{content.departments[department]}</option>
                ))}
              </select>
            </label>
          )}

          <label className="grid gap-2 text-sm font-medium">
            {content.message}
            <Textarea name="message" required minLength={10} maxLength={5000} rows={5} className="min-h-36 resize-y font-normal" />
          </label>
        </fieldset>

        {submission.status === "sent" && (
          <p role="status" className="rounded-lg border bg-muted/40 px-4 py-3 text-sm leading-6">
            {quote ? content.quoteSent : content.sent}
            {submission.reference && (
              <span className="block text-muted-foreground">{content.reference} {submission.reference}</span>
            )}
          </p>
        )}
        {(submission.status === "failed" || submission.status === "rateLimited") && (
          <p role="alert" className="rounded-lg border border-destructive/35 bg-destructive/5 px-4 py-3 text-sm leading-6">
            {content[submission.status]}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button type="submit" disabled={sending} className="min-h-12 max-w-full rounded-xl px-5 font-semibold whitespace-normal">
            {sending ? content.sending : quote ? content.submitQuote : content.submit}
          </Button>
          <Link href="/legal/privacy" className="inline-flex min-h-11 items-center text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">
            {content.privacy}
          </Link>
        </div>
      </form>
    </section>
  );
}
