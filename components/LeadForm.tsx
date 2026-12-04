"use client";

import { useId, useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { CheckboxInput } from "@astryxdesign/core/CheckboxInput";
import { site } from "@/content/site";

type Variant = "kontakt" | "rozmowa" | "ebook" | "newsletter";

const copy: Record<Variant, { submit: string; ok: string }> = {
  kontakt: { submit: "Wyślij wiadomość", ok: "Wiadomość dotarła. Odpowiem w dni robocze, zwykle tego samego dnia." },
  rozmowa: { submit: "Poproś o rozmowę", ok: "Prośba dotarła. Oddzwonię albo napiszę, żeby ustalić termin." },
  ebook: { submit: "Wyślij mi e-book", ok: "Adres zapisany. E-book trafi do Ciebie, gdy tylko będzie gotowy." },
  newsletter: { submit: "Zapisz mnie", ok: "Adres zapisany. Potwierdź zapis linkiem z wiadomości." },
};

export function LeadForm({ variant, topic }: { variant: Variant; topic?: string }) {
  const id = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [when, setWhen] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honey, setHoney] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "sent" | "unsent" | "failed">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const needsName = variant === "kontakt" || variant === "rozmowa";
  const needsMessage = variant === "kontakt" || variant === "rozmowa";

  function validate() {
    const e: Record<string, string> = {};
    if (needsName && name.trim().length < 2) e.name = "Wpisz imię, żebym wiedział, do kogo piszę.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) e.email = "Ten adres wygląda na niepełny. Wpisz go jak imie@domena.pl.";
    if (needsMessage && message.trim().length < 10) e.message = "Napisz w dwóch zdaniach, o co chodzi.";
    if (!consent) e.consent = "Bez zgody nie mogę przetworzyć wiadomości.";
    setErrors(e);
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
          email,
          telefon: phone,
          termin: when,
          wiadomosc: message,
          zgoda: consent ? "tak" : "nie",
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
        ? `Nic nie zostało wysłane: formularz nie jest jeszcze podłączony. Napisz na ${site.email} albo zadzwoń ${site.phone}.`
        : state === "failed"
          ? "Nie udało się wysłać. Spróbuj za chwilę albo napisz bezpośrednio na " + site.email + "."
          : "";

  return (
    <form className={`lead lead--${variant}`} onSubmit={onSubmit} noValidate data-endpoint={site.formEndpoint}>
      {needsName && (
        <TextInput
          label="Imię i nazwisko"
          value={name}
          onChange={setName}
          htmlName="imie"
          autoComplete="name"
          isRequired
          width="100%"
          status={errors.name ? { type: "error", message: errors.name } : undefined}
        />
      )}
      <TextInput
        label="E-mail"
        type="email"
        value={email}
        onChange={setEmail}
        htmlName="email"
        autoComplete="email"
        inputMode="email"
        isRequired
        width="100%"
        status={errors.email ? { type: "error", message: errors.email } : undefined}
      />
      {needsName && (
        <TextInput
          label="Telefon"
          type="tel"
          value={phone}
          onChange={setPhone}
          htmlName="telefon"
          autoComplete="tel"
          inputMode="tel"
          isOptional
          width="100%"
        />
      )}
      {variant === "rozmowa" && (
        <TextInput
          label="Kiedy Ci pasuje? Na przykład: wtorek po 16"
          value={when}
          onChange={setWhen}
          htmlName="termin"
          isOptional
          width="100%"
        />
      )}
      {needsMessage && (
        <TextArea
          label={variant === "rozmowa" ? "O czym chcesz porozmawiać?" : "Wiadomość"}
          value={message}
          onChange={setMessage}
          htmlName="wiadomosc"
          rows={5}
          isRequired
          width="100%"
          status={errors.message ? { type: "error", message: errors.message } : undefined}
        />
      )}
      <CheckboxInput
        label="Zgadzam się na przetwarzanie danych, żeby dostać odpowiedź."
        value={consent}
        onChange={setConsent}
        htmlName="zgoda"
        isRequired
        status={errors.consent ? { type: "error", message: errors.consent } : undefined}
      />
      <p className="lead__policy">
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
      <p className="lead__row">
        <Button type="submit" variant="primary" label={copy[variant].submit} isLoading={state === "busy"} />
      </p>
      <p className="lead__help" role="status" aria-live="polite">
        {help}
      </p>
    </form>
  );
}
