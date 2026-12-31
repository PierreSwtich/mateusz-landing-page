"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { CheckboxInput } from "@astryxdesign/core/CheckboxInput";
import { Providers } from "@/components/Providers";
import { site } from "@/content/site";
import "@astryxdesign/core/astryx.css";
import "@/app/astryx-theme.css";

type Variant = "kontakt" | "rozmowa" | "ebook" | "newsletter";

const copy: Record<Variant, { submit: string; ok: string }> = {
  kontakt: { submit: "Wyślij wiadomość", ok: "Wiadomość dotarła. Odpowiem w dni robocze, zwykle tego samego dnia." },
  rozmowa: { submit: "Poproś o rozmowę", ok: "Prośba dotarła. Oddzwonię albo napiszę, żeby ustalić termin." },
  ebook: { submit: site.ebookFile ? "Wyślij mi e-book" : "Powiadom mnie", ok: "Adres zapisany. E-book trafi do Ciebie, gdy tylko będzie gotowy." },
  newsletter: { submit: "Zapisz mnie", ok: "Adres zapisany. Potwierdź zapis linkiem z wiadomości." },
};

export function LeadForm({ variant, topic }: { variant: Variant; topic?: string }) {
  const id = useId();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [when, setWhen] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honey, setHoney] = useState("");
  const [tries, setTries] = useState(0);
  const [state, setState] = useState<"idle" | "busy" | "sent" | "unsent" | "failed">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const form = useRef<HTMLFormElement>(null);
  const isPhone = (v: string) => /^[+\d][\d\s()-]*$/.test(v.trim()) && v.replace(/\D/g, "").length >= 9;
  const isEmail = (v: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim());

  // After a failed submit the first field with an error takes the focus.
  useEffect(() => {
    const field = Object.keys(errors).length ? form.current?.querySelector<HTMLElement>('[aria-invalid="true"]') : null;
    if (field) {
      // The fixed header would cover the field, so the page is moved by hand: the label stays in view too.
      field.focus({ preventScroll: true });
      const header = document.querySelector("header.top")?.getBoundingClientRect().height ?? 0;
      window.scrollTo({ top: field.getBoundingClientRect().top + window.scrollY - header - 72, behavior: "instant" });
    }
    // Only a new submit moves focus; clearing one error while typing does not.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tries]);

  const edit = (key: string, set: (v: string) => void) => (v: string) => {
    set(v);
    if (errors[key]) setErrors(({ [key]: _, ...rest }) => rest);
  };

  const consents = { ebook: "Chcę dostać e-mail, gdy e-book będzie gotowy. Zgodę mogę cofnąć w każdej chwili.", newsletter: "Chcę dostawać e-mailem informacje o nowych wpisach. Zgodę mogę cofnąć w każdej chwili." };
  // Answering a message needs no consent (art. 6(1)(b) and (f), as the privacy policy says); sending e-mails later does.
  const asks = variant === "ebook" || variant === "newsletter" ? consents[variant] : null;
  const needsName = variant === "kontakt" || variant === "rozmowa";
  const needsMessage = variant === "kontakt" || variant === "rozmowa";

  function validate() {
    const e: Record<string, string> = {};
    if (needsName && name.trim().length < 2) e.name = "Wpisz imię, żebym wiedział, do kogo piszę.";
    if (needsName ? !isEmail(contact) && !isPhone(contact) : !isEmail(contact))
      e.contact = needsName ? "Wpisz numer telefonu albo adres e-mail." : contact.trim() === "" ? "Wpisz adres e-mail." : "Ten adres wygląda na niepełny. Wpisz go jak imie@domena.pl.";
    if (needsMessage && message.trim().length < 10) e.message = "Napisz w dwóch zdaniach, o co chodzi.";
    if (asks && !consent) e.consent = "Bez zgody nie mogę wysyłać Ci e-maili.";
    setErrors(e);
    setTries((n) => n + 1);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (honey) return; // a bot filled the hidden field
    if (!validate()) return;
    if (!site.formEndpoint) {
      setState("unsent");
      return;
    }
    setState("busy");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          formularz: variant,
          temat: topic ?? "",
          imie: name,
          email: isEmail(contact) ? contact.trim() : "",
          telefon: isEmail(contact) ? "" : contact.trim(),
          termin: when,
          wiadomosc: message,
          ...(asks ? { zgoda: consent ? asks : "nie" } : {}),
          strona: typeof window !== "undefined" ? window.location.pathname : "",
        }),
      });
      setState(res.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  }

  const help =
    state === "sent"
      ? copy[variant].ok
      : state === "unsent"
        ? "Nic nie zostało wysłane: formularz nie jest jeszcze podłączony. Zadzwoń albo napisz:"
        : state === "failed"
          ? "Nie udało się wysłać. Spróbuj za chwilę, zadzwoń albo napisz:"
          : "";

  return (
    <Providers>
    <form ref={form} className="form" onSubmit={onSubmit} noValidate method="post" action={site.formEndpoint || undefined}>
      {needsName && (
        <TextInput
          label="Imię"
          value={name}
          onChange={edit("name", setName)}
          htmlName="imie"
          autoComplete="given-name"
          isRequired
          width="100%"
          status={errors.name ? { type: "error", message: errors.name } : undefined}
        />
      )}
      <TextInput
        label={needsName ? "Telefon albo e-mail" : "E-mail"}
        type={needsName ? "text" : "email"}
        value={contact}
        onChange={edit("contact", setContact)}
        htmlName={needsName ? "kontakt" : "email"}
        autoComplete={needsName ? undefined : "email"}
        inputMode={needsName ? undefined : "email"}
        isRequired
        width="100%"
        status={errors.contact ? { type: "error", message: errors.contact } : undefined}
      />
      {variant === "rozmowa" && (
        <TextInput
          label="Kiedy Ci pasuje?"
          description="Na przykład: wtorek po 16, najlepiej mailem."
          value={when}
          onChange={setWhen}
          htmlName="termin"
          isOptional
          width="100%"
        />
      )}
      {needsMessage && (
        <TextArea
          label={variant === "rozmowa" ? "O czym porozmawiamy?" : "Co się dzieje?"}
          value={message}
          onChange={edit("message", setMessage)}
          htmlName="wiadomosc"
          rows={4}
          isRequired
          width="100%"
          status={errors.message ? { type: "error", message: errors.message } : undefined}
        />
      )}
      {asks && <CheckboxInput
        label={asks}
        value={consent}
        onChange={(v: boolean) => {
          setConsent(v);
          if (errors.consent) setErrors(({ consent: _, ...rest }) => rest);
        }}
        htmlName="zgoda"
        isRequired
        status={errors.consent ? { type: "error", message: errors.consent } : undefined}
      />}
      <p className="form__policy">
        {needsMessage && "Dokumentów na razie nie wysyłaj. "}
        Administrator: Mateusz Jaguszewski. <Link href="/polityka-prywatnosci/">Polityka prywatności</Link>.
      </p>
      <label className="visually-hidden" htmlFor={`${id}-firma`}>
        Nie wypełniaj tego pola
      </label>
      <input
        id={`${id}-firma`}
        className="visually-hidden"
        type="text"
        name="firma"
        tabIndex={-1}
        autoComplete="off"
        value={honey}
        onChange={(e) => setHoney(e.target.value)}
      />
      <noscript>
        <p className="form__help">
          Formularz wymaga włączonego JavaScriptu. Zadzwoń: <a href={site.phoneHref}>{site.phone}</a> albo napisz: <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </noscript>
      <p className="form__row">
        <Button type="submit" variant="primary" label={copy[variant].submit} isLoading={state === "busy"} />
      </p>
      <div className="form__help" role="status" aria-live="polite">
        {help && <p>{help}</p>}
        {(state === "unsent" || state === "failed") && (
          <p className="form__reach">
            <a className="link" href={site.phoneHref}>
              {site.phone}
            </a>
            <a className="link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        )}
      </div>
    </form>
    </Providers>
  );
}
