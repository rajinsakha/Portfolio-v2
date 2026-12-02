"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        {/* Inverted block: the one solid, high-contrast panel on the page, so
            the closing ask stands apart from the card-and-border sections
            above it. */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative isolate overflow-hidden rounded-2xl bg-foreground px-6 py-14 text-background md:px-14 md:py-20"
        >
          <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
            <h2 className="font-display max-w-2xl text-5xl font-normal leading-[1.05] tracking-tight text-balance md:text-7xl">
              Have a product to build or a team to extend?
            </h2>

            <div>
              <p className="max-w-md text-base text-background/70 md:text-lg">
                I take on freelance projects, remote or in person, from clients
                in Nepal and worldwide &mdash; web, mobile and the backend
                behind them. Tell me what you&apos;re building.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  asChild
                  className="group w-full bg-background text-foreground hover:bg-background/90 focus-visible:ring-background/50 sm:w-auto"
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
                  className="w-full border-background/50 bg-transparent text-background hover:bg-background/10 hover:text-background dark:border-background/50 dark:bg-transparent dark:hover:bg-background/10 focus-visible:ring-background/50 sm:w-auto"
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
