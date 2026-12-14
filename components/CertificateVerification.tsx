"use client";

import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  CheckCircle2,
  FileCheck2,
  Hash,
  LockKeyhole,
  LoaderCircle,
  Search,
  ShieldCheck,
  Trophy,
  UserRound,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BracketWaveField } from "@/components/events/BracketWaveField";
import { container } from "@/components/marketing/Studio";
import { cn } from "@/lib/utils";

type VerificationState =
  | { status: "idle" }
  | { status: "valid"; certificate: CertificateDetails }
  | { status: "invalid"; code: string }
  | { status: "error" };

type CertificateDetails = {
  code: string;
  recipientName: string;
  eventName: string;
  certificateTitle: string;
  issuedAt: string;
};

type VerifyCertificateResponse =
  | {
      valid: true;
      certificate: CertificateDetails & {
        status: "valid" | "revoked" | "expired";
      };
    }
  | {
      valid: false;
      code?: string;
      status?: "not_found" | "revoked" | "expired";
      error?: string;
    };

const DEMO_CODE = "0001";

const trustItems = [
  { id: "official", icon: FileCheck2, number: "01" },
  { id: "public", icon: Search, number: "02" },
  { id: "private", icon: LockKeyhole, number: "03" },
] as const;

function normalizeCode(value: string) {
  return value.trim().replace(/\s+/g, "").toUpperCase();
}

export default function CertificateVerification() {
  const translate = useTranslations("VerifyCertificate");
  const [code, setCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<VerificationState>({ status: "idle" });
  const normalizedCode = useMemo(() => normalizeCode(code), [code]);

  async function verifyCode(codeToVerify: string) {
    const normalized = normalizeCode(codeToVerify);

    if (!normalized) {
      setResult({ status: "idle" });
      return;
    }

    setIsSubmitting(true);
    setResult({ status: "idle" });

    try {
      const response = await fetch("/api/verify-certificate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code: normalized }),
      });

      if (!response.ok) {
        setResult({ status: "error" });
        return;
      }

      const payload = (await response.json()) as VerifyCertificateResponse;

      if (payload.valid) {
        setResult({
          status: "valid",
          certificate: payload.certificate,
        });
        return;
      }

      setResult({ status: "invalid", code: payload.code ?? normalized });
    } catch {
      setResult({ status: "error" });
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void verifyCode(normalizedCode);
  }

  const displayedCertificate = result.status === "valid" ? result.certificate : null;
  const details = [
    {
      icon: UserRound,
      label: translate("result.valid.fields.recipient"),
      value: displayedCertificate?.recipientName ?? translate("result.valid.demo.recipient"),
    },
    {
      icon: Trophy,
      label: translate("result.valid.fields.award"),
      value: displayedCertificate?.certificateTitle ?? translate("result.valid.demo.award"),
    },
    {
      icon: FileCheck2,
      label: translate("result.valid.fields.event"),
      value: displayedCertificate?.eventName ?? translate("result.valid.demo.event"),
    },
    {
      icon: CalendarDays,
      label: translate("result.valid.fields.issuedAt"),
      value: displayedCertificate?.issuedAt ?? translate("result.valid.demo.issuedAt"),
    },
    {
      icon: Hash,
      label: translate("result.valid.fields.code"),
      value: displayedCertificate?.code ?? DEMO_CODE,
    },
  ];

  return (
    <main className="sx-brand pt-16">
      <section className="studio-intro border-b">
        <div className="studio-wave opacity-30!" aria-hidden>
          <BracketWaveField theme="light" animateOnce />
        </div>
        <div
          className={
            container +
            " relative grid items-start gap-8 py-9 sm:gap-10 sm:py-16 lg:grid-cols-[1fr_1.06fr] lg:gap-14 lg:py-24 xl:gap-24"
          }
        >
          <div className="max-w-2xl lg:pt-12">
            <p className="text-sm font-semibold text-[#216447]">ScripticX / {translate("badge")}</p>
            <h1 className="mt-5 text-[clamp(2.1rem,9.75vw,3.8rem)] lg:text-[clamp(3.2rem,5.25vw,4.75rem)] font-extrabold leading-[1.04] tracking-[-0.055em] text-balance">
              {translate("title")}
            </h1>
            <p className="mt-4 max-w-xl text-pretty leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {translate("description")}
            </p>
          </div>

          <div className="relative isolate w-full max-w-2xl justify-self-start lg:justify-self-end">
            <div
              className="absolute inset-0 -z-10 rotate-2 rounded-2xl bg-[var(--marker)]"
              aria-hidden
            />
            <div className="rounded-2xl border border-[#95b6a5] bg-white shadow-[0_8px_24px_#142d2212]">
              <div className="p-5 sm:p-8 lg:p-7 xl:p-10">
                <Image
                  unoptimized
                  src="/brand/credential.svg"
                  width={90}
                  height={106}
                  alt=""
                  className="float-right -mt-2 mb-2 ml-3 w-14 rotate-6 sm:w-20"
                />
                <p className="font-mono text-xs font-medium text-[#246348]">
                  {translate("badge")} / 01
                </p>
                <h2 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.035em] text-pretty sm:text-3xl">
                  {translate("form.title")}
                </h2>
                <p
                  id="certificate-code-hint"
                  className="mt-3 max-w-xl text-[0.95rem] leading-6 text-pretty text-muted-foreground"
                >
                  {translate("form.description")}
                </p>
                <form className="mt-6 clear-both" onSubmit={handleSubmit}>
                  <label htmlFor="certificate-code" className="text-sm font-semibold">
                    {translate("form.label")}
                  </label>
                  <div className="mt-2 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
                    <Input
                      id="certificate-code"
                      value={code}
                      onChange={(event) => {
                        setCode(event.target.value);
                        setResult({ status: "idle" });
                      }}
                      placeholder={translate("form.placeholder")}
                      className="h-13 rounded-xl border-input bg-background px-4 font-mono text-lg tracking-[0.14em] uppercase shadow-none md:text-lg"
                      autoComplete="off"
                      aria-describedby="certificate-code-hint"
                      aria-invalid={result.status === "invalid"}
                    />
                    <Button
                      type="submit"
                      className="h-13 cursor-pointer rounded-xl px-6 text-base font-semibold disabled:opacity-65"
                      disabled={!normalizedCode || isSubmitting}
                    >
                      {isSubmitting ? <LoaderCircle className="animate-spin" /> : <Search />}
                      {isSubmitting ? translate("form.checking") : translate("form.submit")}
                    </Button>
                  </div>
                </form>
              </div>

              <div
                className="border-t-2 border-dashed p-5 [overflow-wrap:anywhere] sm:p-8 lg:p-7 xl:px-10"
                aria-live="polite"
              >
                <VerificationResult result={result} details={details} isSubmitting={isSubmitting} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className={
          container + " grid divide-y py-9 sm:py-14 md:grid-cols-3 md:divide-x md:divide-y-0"
        }
      >
        {trustItems.map(({ id, icon: Icon, number }) => (
          <article
            key={id}
            className="py-6 first:pt-0 last:pb-0 md:px-6 md:py-0 md:first:pl-0 md:last:pr-0 lg:px-10"
          >
            <div className="flex items-center justify-between">
              <Icon className="size-7 text-[#216447]" strokeWidth={1.7} />
              <span className="font-mono text-xs text-muted-foreground">{number}</span>
            </div>
            <h2 className="mt-4 text-xl font-semibold tracking-tight">
              {translate("trust." + id + ".title")}
            </h2>
            <p className="mt-2 max-w-sm text-[0.95rem] leading-6 text-muted-foreground">
              {translate("trust." + id + ".description")}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}

function VerificationResult({
  result,
  details,
  isSubmitting,
}: {
  result: VerificationState;
  details: Array<{
    icon: LucideIcon;
    label: string;
    value: string;
  }>;
  isSubmitting: boolean;
}) {
  const translate = useTranslations("VerifyCertificate");

  const reduceMotion = useReducedMotion();

  if (isSubmitting) {
    return (
      <ResultShell resultKey="loading">
        <div className="rounded-xl bg-secondary p-4">
          <div className="flex items-center gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background">
              <LoaderCircle className="size-4 animate-spin" />
            </div>
            <div>
              <h3 className="font-semibold">{translate("result.loading.title")}</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {translate("result.loading.description")}
              </p>
            </div>
          </div>
        </div>
      </ResultShell>
    );
  }

  if (result.status === "idle") {
    return (
      <ResultShell resultKey="idle">
        <Alert className="rounded-xl border-transparent bg-secondary p-4 text-foreground shadow-none">
          <ShieldCheck className="size-4" />
          <AlertTitle>{translate("result.idle.title")}</AlertTitle>
          <AlertDescription>{translate("result.idle.description")}</AlertDescription>
        </Alert>
      </ResultShell>
    );
  }

  if (result.status === "invalid") {
    return (
      <ResultShell resultKey="invalid">
        <Alert className="rounded-[var(--sx-radius-card)] border-red-200 bg-red-50 p-4 text-red-950 shadow-none">
          <XCircle className="size-4 text-red-600" />
          <AlertTitle>{translate("result.invalid.title")}</AlertTitle>
          <AlertDescription className="text-red-900/75">
            {translate("result.invalid.description", { code: result.code })}
          </AlertDescription>
        </Alert>
      </ResultShell>
    );
  }

  if (result.status === "error") {
    return (
      <ResultShell resultKey="error">
        <Alert className="rounded-[var(--sx-radius-card)] border-amber-200 bg-amber-50 p-4 text-amber-950 shadow-none">
          <XCircle className="size-4 text-amber-600" />
          <AlertTitle>{translate("result.error.title")}</AlertTitle>
          <AlertDescription className="text-amber-900/75">
            {translate("result.error.description")}
          </AlertDescription>
        </Alert>
      </ResultShell>
    );
  }

  return (
    <ResultShell resultKey="valid">
      <div className="overflow-hidden rounded-xl border border-emerald-200 bg-secondary">
        <div className="flex flex-col gap-4 border-b border-emerald-200 p-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex gap-3">
            <motion.div
              initial={reduceMotion ? false : { scale: 0.75, rotate: -12 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-white"
            >
              <CheckCircle2 className="size-5" />
            </motion.div>
            <div>
              <h3 className="font-semibold text-emerald-950">{translate("result.valid.title")}</h3>
              <p className="mt-1 text-sm leading-6 text-emerald-950/70">
                {translate("result.valid.description")}
              </p>
            </div>
          </div>
          <span className="w-fit shrink-0 rounded-md border border-emerald-300 whitespace-nowrap bg-white px-2.5 py-1 text-xs font-semibold text-emerald-900">
            {translate("result.valid.badge")}
          </span>
        </div>

        <div className="grid gap-px bg-emerald-200 sm:grid-cols-2">
          {details.map(({ icon: Icon, label, value }, index) => (
            <motion.div
              key={label}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.06 + index * 0.045,
                duration: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "min-w-0 bg-white p-4",
                index === details.length - 1 && "sm:col-span-2"
              )}
            >
              <div className="flex gap-3">
                <Icon className="mt-0.5 size-4 shrink-0 text-emerald-700" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="mt-1 break-words font-medium text-emerald-950">{value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </ResultShell>
  );
}

function ResultShell({ children, resultKey }: { children: React.ReactNode; resultKey: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={resultKey}
        initial={reduceMotion ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6, filter: "blur(3px)" }}
        transition={{
          duration: reduceMotion ? 0 : 0.28,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
