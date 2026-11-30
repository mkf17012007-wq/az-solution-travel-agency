"use client";

import { useId, useRef, useState } from "react";
import { CloseIcon } from "@/components/icons";
import type { FormMode } from "@/lib/contactSchema";
import { InquiryForm } from "./InquiryForm";

type ContactDialogProps = {
  buttonClassName?: string;
  buttonLabel?: string;
  mode?: FormMode;
  defaultServices?: string[];
  submitLabel?: string;
  dialogEyebrow?: string;
  dialogTitle?: string;
};

export function ContactDialog({
  buttonClassName = "btn btn--primary btn--lg",
  buttonLabel = "Évaluer ma demande",
  mode = "contact",
  defaultServices,
  submitLabel,
  dialogEyebrow = "Fiche d'évaluation",
  dialogTitle = "Parlons de votre projet"
}: ContactDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [formKey, setFormKey] = useState(0);

  const open = () => {
    setFormKey((count) => count + 1);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button className={buttonClassName} type="button" onClick={open}>
        {buttonLabel}
      </button>

      <dialog
        className="contact-dialog"
        ref={dialogRef}
        aria-labelledby={titleId}
      >
        <div className="contact-dialog__head">
          <div>
            <span className="eyebrow">{dialogEyebrow}</span>
            <h2 id={titleId}>{dialogTitle}</h2>
          </div>
          <button
            className="contact-dialog__close"
            type="button"
            aria-label="Fermer le formulaire"
            onClick={close}
          >
            <CloseIcon size={22} />
          </button>
        </div>

        <div className="contact-dialog__body">
          <InquiryForm
            key={formKey}
            mode={mode}
            defaultServices={defaultServices}
            submitLabel={submitLabel}
            onClose={close}
          />
        </div>
      </dialog>
    </>
  );
}
