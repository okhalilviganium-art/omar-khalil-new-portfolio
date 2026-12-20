"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { ContactData } from "@/types";
import { insertMessage } from "@/lib/supabase/messages";
import { siteConfig, whatsappUrl, phoneUrl } from "@/lib/site-config";

interface ContactProps {
  data: ContactData;
}

export default function Contact({ data }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const contactEmail = (data.email || siteConfig.email).toLowerCase();
  const wa = whatsappUrl();
  const tel = phoneUrl();
  const socials = data.socials;

  const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const showToast = useCallback((msg: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(msg);
    toastTimerRef.current = setTimeout(() => setToast(""), 3500);
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const newErrors: typeof errors = {};

      if (!name.trim()) newErrors.name = "Name is required";
      if (!email.trim()) newErrors.email = "Email is required";
      else if (!isValidEmail(email.trim())) newErrors.email = "Please enter a valid email";
      if (!message.trim()) newErrors.message = "Message is required";

      setErrors(newErrors);
      if (Object.keys(newErrors).length > 0) return;

      setSubmitting(true);

      insertMessage({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim() || "Contact Form Submission",
        message: message.trim(),
      })
        .then(() => {
          setName("");
          setEmail("");
          setMessage("");
          setSubject("");
          setErrors({});
          showToast("Message submitted successfully.");
        })
        .catch(() => {
          showToast("Failed to send message. Please try again.");
        })
        .finally(() => {
          setSubmitting(false);
        });
    },
    [name, email, message, subject, showToast]
  );

  const clearError = (field: keyof typeof errors) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <section className="section" id="sec-5" aria-label="Contact">
      <div className="section-content contact-wrap">
        <div className="section-label" id="dyn-ct-label">{data.label}</div>
        <h2 className="section-title" id="dyn-ct-title">{data.title}</h2>
        <p className="contact-sub" id="dyn-ct-sub">{data.subtitle}</p>
        <a className="contact-email" id="dyn-ct-email" href={`mailto:${contactEmail}`}>
          {contactEmail}
        </a>
        {/* LinkedIn: filled from the dashboard. Leave href empty; the dashboard sets it. The link stays hidden until href is set. */}
        <a
          className="contact-email contact-email--linkedin"
          id="linkedin-link"
          data-social="linkedin"
          href={data.linkedin || undefined}
          rel="me"
        >
          LinkedIn
        </a>
        <div className="contact-channels">
          <a className="btn-glow" href={`mailto:${contactEmail}`}>
            <i className="bi bi-envelope-fill" aria-hidden="true" /> Email me
          </a>
          {wa && (
            <a className="btn-outline-glow" href={wa} target="_blank" rel="noopener noreferrer">
              <i className="bi bi-whatsapp" aria-hidden="true" /> WhatsApp
            </a>
          )}
          {tel && (
            <a className="btn-outline-glow" href={tel} aria-label={`Call ${siteConfig.phone}`}>
              <i className="bi bi-telephone-fill" aria-hidden="true" /> Call
            </a>
          )}
          {siteConfig.cv && (
            <a className="btn-outline-glow" href={siteConfig.cv}>
              <i className="bi bi-file-earmark-person" aria-hidden="true" /> Download CV
            </a>
          )}
        </div>
        <form className="contact-form" id="contactForm" noValidate onSubmit={handleSubmit}>
          <div className="cf-row">
            <div>
              <label className="sr-only" htmlFor="cf-name">Your name</label>
              <input
                className={`cf-field${errors.name ? " cf-error" : ""}`}
                id="cf-name"
                type="text"
                placeholder="Your name"
                autoComplete="name"
                value={name}
                onChange={(e) => { setName(e.target.value); clearError("name"); }}
              />
              {errors.name && <div className="cf-error-msg">{errors.name}</div>}
            </div>
            <div>
              <label className="sr-only" htmlFor="cf-email">Email address</label>
              <input
                className={`cf-field${errors.email ? " cf-error" : ""}`}
                id="cf-email"
                type="email"
                placeholder="Email address"
                autoComplete="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); clearError("email"); }}
              />
              {errors.email && <div className="cf-error-msg">{errors.email}</div>}
            </div>
          </div>
          <div>
            <label className="sr-only" htmlFor="cf-msg">Message</label>
            <textarea
              className={`cf-field${errors.message ? " cf-error" : ""}`}
              id="cf-msg"
              placeholder="Tell me about the role or the project..."
              value={message}
              onChange={(e) => { setMessage(e.target.value); clearError("message"); }}
            />
            {errors.message && <div className="cf-error-msg">{errors.message}</div>}
          </div>
          <button
            className={`btn-glow${submitting ? " cf-btn-disabled" : ""}`}
            id="cf-submit"
            type="submit"
            disabled={submitting}
          >
            <span className="cf-btn-text" style={{ display: submitting ? "none" : "inline" }}>
              Send message &nbsp;<i className="bi bi-send-fill" />
            </span>
            <span className="cf-btn-loading" style={{ display: submitting ? "inline" : "none" }}>
              <span className="cf-spinner" /> Sending...
            </span>
          </button>
        </form>
        <div className="socials" id="dyn-socials">
          {socials.map((s, i) => (
            <a key={i} href={s.url} className="social-btn" title={s.title} aria-label={s.title} target="_blank" rel="noopener noreferrer">
              <i className={`bi ${s.icon}`} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      {toast && <div className="site-toast show" role="status">{toast}</div>}
    </section>
  );
}
