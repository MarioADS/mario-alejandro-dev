"use client";

import type { ReactNode } from "react";
import { emailParts } from "@/content/profile";
import { MailIcon } from "./icons";

type EmailLinkProps = {
  className?: string;
  // Sin children se muestra solo el icono.
  children?: ReactNode;
};

export function EmailLink({ className, children }: EmailLinkProps) {
  // El mailto se arma solo al hacer clic para no exponer el correo a scrapers.
  function openMail() {
    window.location.href = `mailto:${emailParts.user}@${emailParts.domain}`;
  }

  return (
    <button
      type="button"
      onClick={openMail}
      aria-label={children ? undefined : "Enviar correo"}
      title={children ? undefined : "Correo"}
      className={className}
    >
      {children ?? <MailIcon className="size-5" />}
    </button>
  );
}
