"use client";

import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Sparkles,
} from "lucide-react";
import Script from "next/script";
import { useState, type FormEvent } from "react";
import type { Contact, Profile } from "@/content/site";
import { MagneticButton } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { cn, isValidEmail } from "@/lib/utils";

type ContactSectionProps = {
  contact: Contact;
  profile: Profile;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactSection({ contact, profile }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Collaboration");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setStatus("error");
      setError("Please enter your name.");
      return;
    }

    if (!isValidEmail(email.trim())) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }

    if (message.trim().length < 12) {
      setStatus("error");
      setError("Please add a little more detail to your message.");
      return;
    }

    setStatus("submitting");

    try {
      const turnstileToken =
        (
          window as unknown as {
            turnstile?: { getResponse: () => string };
          }
        ).turnstile?.getResponse() ?? "";

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          company,
          turnstileToken,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || !data.success) {
        throw new Error(data.error || "The message could not be sent.");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setSubject("Collaboration");
      setMessage("");
      setCompany("");
    } catch (caught) {
      setStatus("error");
      setError(
        caught instanceof Error
          ? caught.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <section
      id="contact"
      className="section-anchor section-y relative overflow-hidden"
    >
      <div className="pointer-events-none absolute -left-20 top-1/4 h-[30rem] w-[30rem] rounded-full bg-accent/[0.06] blur-[130px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[24rem] w-[24rem] rounded-full bg-cyan/[0.04] blur-[120px]" />

      <div className="container-x relative">
        <SectionHeading
          index="09"
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build
              <br />
              <span className="text-gradient">something considered.</span>
            </>
          }
          description={contact.description}
        />

        <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="flex h-full flex-col justify-between gap-8 rounded-3xl border border-line bg-surface/45 p-5 sm:p-7">
              <div>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
                  </span>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-emerald">
                    {profile.availability}
                  </p>
                </div>

                <h3 className="mt-6 max-w-sm font-display text-2xl leading-tight tracking-[-0.03em] sm:text-3xl">
                  {contact.collaboration}
                </h3>

                <div className="mt-7 space-y-3">
                  <a
                    href={`mailto:${contact.email}`}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-background/40 px-4 py-3.5 transition hover:border-accent/40"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-accent">
                        <Mail className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                          Email
                        </span>
                        <span className="block truncate text-sm text-foreground">
                          {contact.email}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition group-hover:text-foreground" />
                  </a>

                  <button
                    type="button"
                    onClick={() => void copyEmail()}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-line bg-background/40 px-4 py-3.5 text-left transition hover:border-accent/40"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted">
                        {copied ? (
                          <Check className="h-4 w-4 text-emerald" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </span>
                      <span>
                        <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                          Clipboard
                        </span>
                        <span className="block text-sm text-foreground">
                          {copied ? "Email copied" : "Copy email address"}
                        </span>
                      </span>
                    </span>
                  </button>
                </div>

                <div className="mt-7">
                  <p className="eyebrow mb-3">Professional links</p>
                  <SocialLinks links={profile.socials} />
                </div>

                <div className="mt-7 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  <MapPin className="h-3.5 w-3.5" /> {profile.location}
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-background/40 p-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">Ask the portfolio</p>
                    <p className="mt-1 text-xs leading-5 text-muted">
                      A verified-content assistant for quick questions about
                      projects, skills, research, and contact.
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        window.dispatchEvent(new Event("open-assistant"))
                      }
                      className="mt-3 flex items-center gap-1.5 text-xs text-accent transition hover:text-foreground"
                    >
                      Open assistant <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-3xl border border-line bg-surface/50 p-5 sm:p-7">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow mb-2">Project inquiry</p>
                  <h3 className="font-display text-xl tracking-[-0.02em]">
                    Tell me what you&apos;re thinking.
                  </h3>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line text-muted">
                  <MessageCircle className="h-4 w-4" />
                </span>
              </div>

              {status === "success" ? (
                <div className="rounded-2xl border border-emerald/30 bg-emerald/[0.07] p-5">
                  <div className="flex items-center gap-2 text-emerald">
                    <Check className="h-5 w-5" />
                    <p className="text-sm font-medium">Message received.</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    Thank you for reaching out. Your message has been stored
                    securely. I&apos;ll respond at the email address you provided.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-4 rounded-full border border-line px-4 py-2 text-xs text-muted transition hover:border-accent/50 hover:text-foreground"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="admin-label">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Your name"
                        autoComplete="name"
                        className="admin-input"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="admin-label">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        className="admin-input"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="admin-label">
                      What is this about?
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(event) => setSubject(event.target.value)}
                      className="admin-input"
                    >
                      <option>Collaboration</option>
                      <option>Project inquiry</option>
                      <option>Research exchange</option>
                      <option>Speaking or writing</option>
                      <option>Something else</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="admin-label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder={contact.inquiry}
                      rows={5}
                      className="admin-input resize-none"
                      required
                    />
                  </div>

                  <div className="hidden" aria-hidden>
                    <label htmlFor="contact-company">Company</label>
                    <input
                      id="contact-company"
                      value={company}
                      onChange={(event) => setCompany(event.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {turnstileSiteKey ? (
                    <div>
                      <Script
                        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
                        strategy="lazyOnload"
                      />
                      <div
                        className="cf-turnstile"
                        data-sitekey={turnstileSiteKey}
                      />
                    </div>
                  ) : null}

                  <div aria-live="polite">
                    {error ? (
                      <p className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-3 text-xs leading-5 text-red-300">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        {error}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-xs text-[10px] leading-5 text-muted/60">
                      Validated, honeypot-protected, and stored privately. No
                      third-party marketing lists.
                    </p>
                    <MagneticButton
                      type="submit"
                      disabled={status === "submitting"}
                      className={cn("w-full sm:w-auto")}
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Sending
                        </>
                      ) : (
                        <>
                          Send message <Send className="h-4 w-4" />
                        </>
                      )}
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      {turnstileSiteKey ? (
        <div className="sr-only" aria-hidden>
          Spam protection enabled.
        </div>
      ) : null}
    </section>
  );
}