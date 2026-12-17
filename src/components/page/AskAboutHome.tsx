"use client";

import { useState } from "react";
import { ArrowButton, type ButtonVariant } from "../ui/ArrowButton";
import { HomesDialog } from "../ui/LeadDialogs";

/** CTA that opens the site's existing home-search / selling lead dialog. */
export function AskAboutHome({
  area,
  label = "Find a Home Like This",
  mode = "Buy",
  variant = "primary",
  className = "w-full justify-between",
}: {
  area: string;
  label?: string;
  mode?: "Buy" | "Sell";
  variant?: ButtonVariant;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <ArrowButton variant={variant} onClick={() => setOpen(true)} className={className}>
        {label}
      </ArrowButton>
      <HomesDialog open={open} onOpenChange={setOpen} area={area} mode={mode} />
    </>
  );
}
