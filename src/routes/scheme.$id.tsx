import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, FileText, ListChecks, UserCheck, ExternalLink, Sparkles } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { useLanguage } from "@/lib/language";
import { SCHEMES, getSchemeContent, type SchemeType } from "@/lib/schemes";

export const Route = createFileRoute("/scheme/$id")({
  component: SchemeApplyPage,
});

const TYPE_DOCS: Record<SchemeType, string[]> = {
  subsidy: [
    "Aadhaar card",
    "Bank passbook (linked with Aadhaar)",
    "Land records / pattadar passbook",
    "Recent passport-size photo",
    "Caste certificate (if SC/ST claim)",
  ],
  loan: [
    "Aadhaar card & PAN card",
    "Bank passbook & last 6 months statement",
    "Land ownership / cultivation proof",
    "Income / crop details proof",
    "Passport-size photos",
    "Quotation/invoice (for asset purchase)",
  ],
  insurance: [
    "Aadhaar card",
    "Bank passbook (linked with Aadhaar)",
    "Sowing certificate / crop declaration",
    "Land records / lease agreement",
    "Premium payment receipt",
  ],
};

const TYPE_STEPS: Record<SchemeType, string[]> = {
  subsidy: [
    "Visit your nearest CSC / Krishi office or the scheme's official portal.",
    "Fill the application form with your details and bank account.",
    "Upload / submit the required documents.",
    "Officials verify land and eligibility records.",
    "On approval, subsidy is credited directly to your bank account (DBT).",
  ],
  loan: [
    "Visit your nearest bank branch (PSU, RRB or co-operative).",
    "Ask for the relevant loan application form.",
    "Submit KYC, land and income documents.",
    "Bank verifies records and inspects the activity.",
    "Loan is sanctioned and disbursed to your account in instalments.",
  ],
  insurance: [
    "Apply through your bank, CSC or PMFBY/insurance portal.",
    "Declare the crop / asset and pay the farmer share of premium.",
    "Keep the policy/premium receipt safe.",
    "In case of loss, report within 72 hours to bank/insurer.",
    "Claim is settled directly into your bank account after assessment.",
  ],
};

const TYPE_PORTAL: Record<SchemeType, { label: string; url: string }> = {
  subsidy: { label: "DBT Agriculture Portal", url: "https://dbtagriculture.gov.in/" },
  loan: { label: "NABARD — Schemes & Loans", url: "https://www.nabard.org/" },
  insurance: { label: "PMFBY Official Portal", url: "https://pmfby.gov.in/" },
};

function SchemeApplyPage() {
  const { id } = useParams({ from: "/scheme/$id" });
  const { lang } = useLanguage();
  const scheme = SCHEMES.find((s) => s.id === id);

  if (!scheme) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <TopBar />
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
          <p className="text-center text-muted-foreground">Scheme not found.</p>
          <div className="mt-6 text-center">
            <Link to="/schemes" className="text-primary hover:underline">
              ← Back to schemes
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const c = getSchemeContent(scheme, lang);
  const docs = TYPE_DOCS[scheme.type];
  const steps = TYPE_STEPS[scheme.type];
  const portal = TYPE_PORTAL[scheme.type];

  const typeLabel =
    scheme.type === "loan" ? "Loan" : scheme.type === "insurance" ? "Insurance" : "Subsidy";

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopBar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        <Link
          to="/schemes"
          className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card px-4 py-2 text-sm font-semibold text-foreground shadow-sm transition hover:border-primary/40 hover:shadow-md"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </Link>

        <header className="mt-6 sm:mt-8">
          <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {typeLabel}
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {c.name}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Quick application guide — eligibility, benefits, documents and steps.
          </p>
        </header>

        <section className="mt-6 rounded-3xl border border-border/60 bg-card p-5 shadow-[var(--shadow-card)] sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
            <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
            Key Benefits
          </h2>
          <ul className="mt-3 flex flex-col gap-2">
            {c.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2 text-sm sm:text-base">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5 rounded-3xl border border-border/60 bg-card p-5 shadow-[var(--shadow-card)] sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
            <UserCheck className="h-5 w-5 text-primary" aria-hidden="true" />
            Eligibility
          </h2>
          <p className="mt-2 text-sm text-foreground/85 sm:text-base">{c.eligibility}</p>
        </section>

        <section className="mt-5 rounded-3xl border border-border/60 bg-card p-5 shadow-[var(--shadow-card)] sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
            <FileText className="h-5 w-5 text-primary" aria-hidden="true" />
            Required Documents
          </h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {docs.map((d, i) => (
              <li key={i} className="flex items-start gap-2 text-sm sm:text-base">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5 rounded-3xl border border-border/60 bg-card p-5 shadow-[var(--shadow-card)] sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
            <ListChecks className="h-5 w-5 text-primary" aria-hidden="true" />
            Application Process
          </h2>
          <ol className="mt-3 flex flex-col gap-3">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-3 text-sm sm:text-base">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {i + 1}
                </span>
                <span className="pt-0.5">{s}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="text-xs text-muted-foreground sm:text-sm">
            Tip: Carry original documents during verification.
          </p>
          <a
            href={portal.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:opacity-90"
          >
            Go to {portal.label}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </main>
    </div>
  );
}
