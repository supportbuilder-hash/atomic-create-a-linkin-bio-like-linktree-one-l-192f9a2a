"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Mail, ShieldCheck, Bell, ArrowRight, CheckCircle, HelpCircle, ChevronDown, ExternalLink, Lock, Clock } from 'lucide-react';
import { useTranslations } from "next-intl";
import Reveal from "@/components/Reveal";
import { staggerContainer, fadeInUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

const UPDATE_URL = "https://msbmgmt1.wixsite.com/my-site-7";

type LinkItemData = { label: string; description: string; href: string };
type WhyItemData = { title: string; description: string };
type StepItemData = { title: string; description: string };
type FaqItemData = { question: string; answer: string };

const LINK_ICONS = [Mail, ShieldCheck, Bell, Clock] as const;
const WHY_ICONS = [ShieldCheck, Bell, Lock] as const;

const hoverScale: Variants = {
  hidden: {},
  visible: {},
};

export default function HomePage() {
  const t = useTranslations();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const linkItems = (
    Array.isArray(t.raw("home.links.items")) ? t.raw("home.links.items") : []
  ) as LinkItemData[];
  const whyItems = (
    Array.isArray(t.raw("home.why.items")) ? t.raw("home.why.items") : []
  ) as WhyItemData[];
  const stepItems = (
    Array.isArray(t.raw("home.steps.items")) ? t.raw("home.steps.items") : []
  ) as StepItemData[];
  const faqItems = (
    Array.isArray(t.raw("home.faq.items")) ? t.raw("home.faq.items") : []
  ) as FaqItemData[];

  return (
    <main className="relative">
      {/* PROFILE / HERO */}
      <Reveal>
        <section
          id="profile"
          className="relative overflow-hidden bg-mesh px-4 pb-16 pt-20 sm:pt-28"
        >
          <div className="mx-auto flex max-w-md flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative"
            >
              <div className="absolute inset-0 -z-10 rounded-full bg-primary/30 blur-2xl" aria-hidden="true" />
              <img
                src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/fe99d70334944edbb3325f3ff8e7458f.jpg"
                alt={t("home.hero.avatarAlt")}
                className="h-24 w-24 rounded-full border-4 border-background object-cover shadow-glow ring-2 ring-primary/40 sm:h-28 sm:w-28"
              />
            </motion.div>

            <span className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-glow">
              {t("home.hero.eyebrow")}
            </span>

            <h1 className="mt-4 text-balance font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {t("home.hero.title")}
            </h1>

            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
              {t("home.hero.description")}
            </p>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="mt-8 w-full">
              <Link
                href={UPDATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-brand px-6 py-4 text-base font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none"
              >
                {t("home.hero.cta")}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* LINKTREE-STYLE STACKED LINKS */}
      <Reveal>
        <section id="links" className="px-4 py-14">
          <div className="mx-auto max-w-md">
            <h2 className="mb-6 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              {t("home.links.title")}
            </h2>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="flex flex-col gap-3"
            >
              {linkItems.map((item, i) => {
                const Icon = LINK_ICONS[i % LINK_ICONS.length];
                const isExternal = item.href.startsWith("http");
                return (
                  <motion.div key={item.label} variants={fadeInUp}>
                    <Link
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 rounded-xl border border-border bg-card px-5 py-4 text-left shadow-glow transition hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="flex-1">
                        <span className="block text-sm font-semibold text-card-foreground">
                          {item.label}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {item.description}
                        </span>
                      </span>
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* WHY IT MATTERS */}
      <Reveal>
        <section id="why" className="bg-muted/40 px-4 py-16 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                {t("home.why.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t("home.why.title")}
              </h2>
              <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                {t("home.why.subtitle")}
              </p>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3"
            >
              {whyItems.map((item, i) => {
                const Icon = WHY_ICONS[i % WHY_ICONS.length];
                return (
                  <motion.div
                    key={item.title}
                    variants={fadeInUp}
                    className="surface-elevated rounded-2xl border border-border bg-card p-6 text-left"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-semibold text-card-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* HOW TO UPDATE - STEPS */}
      <Reveal>
        <section id="steps" className="px-4 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                {t("home.steps.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t("home.steps.title")}
              </h2>
            </div>

            <ol className="mt-10 flex flex-col gap-4">
              {stepItems.map((step, i) => (
                <motion.li
                  key={step.title}
                  variants={hoverScale}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.08 }}
                  className="flex items-start gap-4 rounded-xl border border-border bg-card p-5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-card-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>
      </Reveal>

      {/* FAQ */}
      <Reveal>
        <section id="faq" className="bg-muted/40 px-4 py-16 sm:py-20">
          <div className="mx-auto max-w-2xl">
            <div className="text-center">
              <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                {t("home.faq.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t("home.faq.title")}
              </h2>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              {faqItems.map((item, i) => {
                const isOpen = openFaq === i;
                return (
                  <div
                    key={item.question}
                    className="overflow-hidden rounded-xl border border-border bg-card"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <span className="flex items-center gap-3 text-sm font-semibold text-card-foreground">
                        <HelpCircle className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        {item.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300",
                          isOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4">
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* FINAL CTA */}
      <Reveal>
        <section id="cta" className="px-4 pb-24 pt-4">
          <div className="mx-auto max-w-2xl rounded-2xl bg-gradient-brand px-6 py-12 text-center shadow-glow sm:px-12">
            <CheckCircle className="mx-auto h-10 w-10 text-primary-foreground" aria-hidden="true" />
            <h2 className="mt-4 text-balance font-display text-2xl font-semibold tracking-tight text-primary-foreground sm:text-3xl">
              {t("home.cta.title")}
            </h2>
            <p className="mt-3 text-pretty leading-relaxed text-primary-foreground/80">
              {t("home.cta.subtitle")}
            </p>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="mt-7 inline-block">
              <Link
                href={UPDATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-background px-7 py-3.5 text-base font-semibold text-foreground shadow-glow transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none"
              >
                {t("home.cta.button")}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}