"use client";

import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, fieldErrors } from "@/lib/validation/contact";
import type { ContactFieldErrors } from "@/lib/validation/contact";

type Status = "idle" | "submitting" | "success" | "error";

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="section-label">
        {label}
        {optional ? " (optional)" : null}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-destructive text-sm">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [serverMessage, setServerMessage] = useState<string>();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const values = Object.fromEntries(new FormData(event.currentTarget));
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      setStatus("idle");
      return;
    }

    setErrors({});
    setServerMessage(undefined);
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        fields?: ContactFieldErrors;
      };
      if (!response.ok) {
        setErrors(data.fields ?? {});
        setServerMessage(
          data.error ?? "Something went wrong. Please try again.",
        );
        setStatus("error");
        return;
      }
      formRef.current?.reset();
      setStatus("success");
    } catch {
      setServerMessage(
        "Network error. Please check your connection and try again.",
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="card-surface flex flex-col items-start gap-4 p-8"
      >
        <CheckCircle2 className="text-accent size-8" aria-hidden />
        <p className="text-title">Message sent</p>
        <p className="text-muted-foreground">
          Thank you for getting in touch. You will receive a reply by email.
        </p>
        <Button variant="outline" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  const describedBy = (id: keyof ContactFieldErrors) =>
    errors[id] ? `${id}-error` : undefined;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            required
            className="h-11"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
          />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="h-11"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
          />
        </Field>
      </div>
      <Field id="subject" label="Subject" optional error={errors.subject}>
        <Input id="subject" name="subject" className="h-11" />
      </Field>
      <Field id="message" label="Message" error={errors.message}>
        <Textarea
          id="message"
          name="message"
          rows={7}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message")}
        />
      </Field>

      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "error" && serverMessage ? (
        <p role="alert" className="text-destructive text-sm">
          {serverMessage}
        </p>
      ) : null}

      <Button
        type="submit"
        size="lg"
        className="h-11 rounded-xl px-6"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            Send message <Send aria-hidden />
          </>
        )}
      </Button>
    </form>
  );
}
