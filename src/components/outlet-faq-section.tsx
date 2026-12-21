"use client";

import React from "react";
import { Clock, MapPin, WhatsappLogo } from "@phosphor-icons/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import {
  FAQS,
  OUTLET_ADDRESS,
  OUTLET_HOURS,
  WHATSAPP_NUMBER,
} from "@/data/menu";
import { cn } from "cn";

export function OutletFaqSection() {
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Halo Donat Tempo, saya ingin menanyakan ketersediaan batch hari ini."
  )}`;

  return (
    <section
      id="outlet"
      className="scroll-mt-20 border-t border-border py-20 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Kunjungi Dapur Cipete
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Tersedia layanan ambil langsung di konter serta pengiriman instan
            ke seluruh area Jakarta dan sekitarnya.
          </p>

          <div className="mt-8 space-y-5 rounded-2xl border border-border bg-card p-6">
            <div className="flex items-start gap-3.5">
              <MapPin
                size={20}
                weight="regular"
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-primary-text"
              />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Outlet Cipete
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                  {OUTLET_ADDRESS}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock
                size={20}
                weight="regular"
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-primary-text"
              />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Jam Buka Harian
                </p>
                <p className="mt-0.5 font-mono text-sm text-muted-foreground tabular-nums">
                  Setiap hari, {OUTLET_HOURS}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "default" }),
                  "w-full sm:w-auto"
                )}
              >
                <WhatsappLogo size={18} weight="regular" aria-hidden="true" />
                <span>Chat WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h3 className="font-display text-xl font-bold text-foreground">
            Pertanyaan Umum
          </h3>
          <Accordion className="mt-4">
            {FAQS.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
