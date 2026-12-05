"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  Info,
} from "lucide-react";
import { siteConfig } from "@/config/site";

interface ContactFormState {
  name: string;
  email: string;
  service: string;
  message: string;
}

const initialFormState: ContactFormState = {
  name: "",
  email: "",
  service: "Site Vitrine",
  message: "",
};

const serviceOptions = [
  "Site Vitrine",
  "Produit & Web App",
  "Identité & Direction Artistique",
  "Design System",
  "Autre demande",
];

export default function ContactSection() {
  const [formState, setFormState] =
    useState<ContactFormState>(initialFormState);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedPayload, setSubmittedPayload] =
    useState<ContactFormState | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (trimmedName.length < 2) {
      setErrorMessage("Veuillez indiquer votre nom (au moins 2 caractères).");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage("Veuillez saisir une adresse e-mail valide.");
      return;
    }

    if (trimmedMessage.length < 10) {
      setErrorMessage(
        "Merci de détailler brièvement votre besoin (au moins 10 caractères)."
      );
      return;
    }

    setIsSubmitting(true);

    // Simulation locale en mode démonstration (aucune requête réseau ni envoi réel)
    window.setTimeout(() => {
      setSubmittedPayload({
        name: trimmedName,
        email: trimmedEmail,
        service: formState.service,
        message: trimmedMessage,
      });
      setFormState(initialFormState);
      setIsSubmitting(false);
    }, 450);
  }

  return (
    <section className="pt-12 pb-24 bg-brand-bg min-h-[calc(100vh-80px)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent mb-3">
            Contact
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-brand-fg tracking-tight mb-4">
            Parlons de votre projet
          </h1>
          <p className="text-brand-muted text-base sm:text-lg leading-relaxed">
            Ce formulaire fonctionne en mode démonstration afin de tester le
            parcours complet sans envoi réel de données.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Formulaire de contact en mode démonstration */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 bg-brand-card rounded-3xl p-7 sm:p-9 border border-brand-border shadow-sm"
          >
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-brand-accent-soft border border-brand-accent/20 text-xs sm:text-sm text-brand-fg/85 mb-7">
              <Info
                size={18}
                aria-hidden="true"
                className="text-brand-accent shrink-0 mt-0.5"
              />
              <p>
                <strong className="text-brand-fg font-semibold">
                  Mode démonstration actif :
                </strong>{" "}
                la soumission valide vos champs côté client et affiche un aperçu
                de confirmation sans transmettre aucune information à un serveur
                externe.
              </p>
            </div>

            {submittedPayload ? (
              <div
                role="status"
                aria-live="polite"
                className="space-y-6 py-4"
              >
                <div className="flex items-start gap-3.5 text-brand-accent">
                  <CheckCircle2
                    size={28}
                    aria-hidden="true"
                    className="shrink-0 mt-0.5"
                  />
                  <div>
                    <h2 className="font-heading text-2xl font-bold text-brand-fg">
                      Message simulé avec succès
                    </h2>
                    <p className="text-sm text-brand-muted mt-1">
                      Merci {submittedPayload.name}. Aucune donnée n&apos;a été
                      envoyée (mode démonstration du template).
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-brand-surface border border-brand-border p-5 space-y-2.5 text-sm">
                  <p className="text-brand-muted">
                    <span className="text-brand-fg font-semibold">Nom :</span>{" "}
                    {submittedPayload.name}
                  </p>
                  <p className="text-brand-muted">
                    <span className="text-brand-fg font-semibold">Email :</span>{" "}
                    {submittedPayload.email}
                  </p>
                  <p className="text-brand-muted">
                    <span className="text-brand-fg font-semibold">
                      Prestation :
                    </span>{" "}
                    {submittedPayload.service}
                  </p>
                  <p className="text-brand-muted whitespace-pre-line">
                    <span className="text-brand-fg font-semibold">
                      Message :
                    </span>{" "}
                    {submittedPayload.message}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedPayload(null)}
                  className="px-6 py-3 bg-brand-btn-bg text-brand-btn-fg hover:bg-brand-btn-hover hover:text-brand-btn-hover-fg font-semibold text-sm rounded-full transition-colors cursor-pointer"
                >
                  Envoyer un autre message de test
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-brand-fg mb-2"
                    >
                      Nom complet
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      className="w-full bg-brand-bg border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-fg placeholder:text-brand-muted/70 focus:outline-none focus:border-brand-accent focus:bg-brand-card transition-colors"
                      placeholder="Ex. Camille Martin"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-brand-fg mb-2"
                    >
                      Adresse e-mail
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      className="w-full bg-brand-bg border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-fg placeholder:text-brand-muted/70 focus:outline-none focus:border-brand-accent focus:bg-brand-card transition-colors"
                      placeholder="camille@entreprise.example"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-semibold text-brand-fg mb-2"
                  >
                    Type de besoin
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={formState.service}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        service: e.target.value,
                      }))
                    }
                    className="w-full bg-brand-bg border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-fg focus:outline-none focus:border-brand-accent focus:bg-brand-card transition-colors"
                  >
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-brand-fg mb-2"
                  >
                    Votre message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    className="w-full bg-brand-bg border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-fg placeholder:text-brand-muted/70 focus:outline-none focus:border-brand-accent focus:bg-brand-card transition-colors resize-y"
                    placeholder="Décrivez votre projet, vos objectifs et l'échéance souhaitée..."
                  />
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="text-sm text-rose-600 [html[data-design='nocturne']_&]:text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-xl px-4 py-3"
                  >
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-btn-bg text-brand-btn-fg hover:bg-brand-btn-hover hover:text-brand-btn-hover-fg font-semibold py-3.5 px-6 rounded-full disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {isSubmitting
                    ? "Simulation de l'envoi..."
                    : "Tester l'envoi (mode démonstration)"}
                </button>
              </form>
            )}
          </motion.div>

          {/* Coordonnées fictives */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-brand-card rounded-3xl p-7 sm:p-8 border border-brand-border shadow-xs space-y-6">
              <div>
                <h2 className="font-heading text-2xl font-bold text-brand-fg mb-1">
                  Coordonnées fictives
                </h2>
                <p className="text-xs text-brand-muted">
                  Personnalisables dans{" "}
                  <code className="text-brand-accent font-medium">
                    config/site.ts
                  </code>
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="bg-brand-accent-soft p-3 rounded-xl shrink-0">
                    <MapPin
                      size={20}
                      aria-hidden="true"
                      className="text-brand-accent"
                    />
                  </div>
                  <div>
                    <h3 className="text-brand-fg font-semibold text-sm">
                      Adresse du studio
                    </h3>
                    <p className="text-brand-muted text-sm mt-0.5">
                      {siteConfig.contact.addressLine1}
                      <br />
                      {siteConfig.contact.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-brand-accent-soft p-3 rounded-xl shrink-0">
                    <Mail
                      size={20}
                      aria-hidden="true"
                      className="text-brand-accent"
                    />
                  </div>
                  <div>
                    <h3 className="text-brand-fg font-semibold text-sm">
                      E-mail
                    </h3>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-brand-muted text-sm mt-0.5 hover:text-brand-accent transition-colors inline-block"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-brand-accent-soft p-3 rounded-xl shrink-0">
                    <Phone
                      size={20}
                      aria-hidden="true"
                      className="text-brand-accent"
                    />
                  </div>
                  <div>
                    <h3 className="text-brand-fg font-semibold text-sm">
                      Téléphone
                    </h3>
                    <p className="text-brand-muted text-sm mt-0.5">
                      {siteConfig.contact.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-brand-accent-soft p-3 rounded-xl shrink-0">
                    <Clock
                      size={20}
                      aria-hidden="true"
                      className="text-brand-accent"
                    />
                  </div>
                  <div>
                    <h3 className="text-brand-fg font-semibold text-sm">
                      Horaires
                    </h3>
                    <p className="text-brand-muted text-sm mt-0.5">
                      {siteConfig.contact.hours}
                    </p>
                    <p className="text-xs font-medium text-brand-accent mt-1">
                      {siteConfig.contact.responseDelay}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-card rounded-3xl p-7 border border-brand-border shadow-xs">
              <h3 className="font-heading text-lg font-bold text-brand-fg mb-4">
                Réseaux de démonstration
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {siteConfig.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-surface border border-brand-border text-sm font-medium text-brand-fg hover:border-brand-accent hover:text-brand-accent transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
