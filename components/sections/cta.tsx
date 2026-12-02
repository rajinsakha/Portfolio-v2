"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        {/* Follows the theme. Light: a step darker than the page. Dark: a step
            lighter. A border keeps the edge visible in both. */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          // Cursor position goes straight into CSS variables, so tracking the
          // pointer never re-renders React.
          onPointerMove={(e) => {
            const el = e.currentTarget;
            const rect = el.getBoundingClientRect();
            el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
            el.style.setProperty("--my", `${e.clientY - rect.top}px`);
          }}
          className="group/cta relative isolate overflow-hidden rounded-2xl border border-border bg-muted px-6 py-14 text-foreground dark:bg-card md:px-14 md:py-20 [--mx:75%] [--my:25%]"
        >
          {/* Hover spotlight: a primary-colour glow follows the cursor, and a
              dot grid is revealed only inside it. Fine pointers only; on touch
              the panel stays solid. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/cta:opacity-100"
            style={{
              background:
                "radial-gradient(420px circle at var(--mx) var(--my), color-mix(in oklch, var(--primary) 22%, transparent), transparent 65%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/cta:opacity-100"
            style={{
              backgroundImage:
                "radial-gradient(circle, color-mix(in oklch, var(--foreground) 35%, transparent) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
              maskImage:
                "radial-gradient(260px circle at var(--mx) var(--my), #000, transparent 70%)",
              WebkitMaskImage:
                "radial-gradient(260px circle at var(--mx) var(--my), #000, transparent 70%)",
            }}
          />

          <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
            <h2 className="font-display max-w-2xl text-5xl font-normal leading-[1.05] tracking-tight text-balance md:text-7xl">
              Have a product to build or a team to extend?
            </h2>

            <div>
              <p className="max-w-md text-base text-muted-foreground md:text-lg">
                I take on freelance projects, remote or in person, from clients
                in Nepal and worldwide &mdash; web, mobile and the backend
                behind them. Tell me what you&apos;re building.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  asChild
                  className="group w-full transition-[box-shadow,background-color] hover:shadow-[0_0_32px_-2px_var(--primary)] sm:w-auto"
                >
                  <Link href="#contact">
                    Start a project
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="w-full bg-transparent transition-[border-color,background-color] hover:border-primary hover:bg-primary/10 dark:bg-transparent dark:hover:border-primary dark:hover:bg-primary/10 sm:w-auto"
                >
                  <Link href="/projects">View My Work</Link>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
