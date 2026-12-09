import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { AnimatePresence, motion } from "motion/react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { LuCircleCheck, LuMail, LuMapPin, LuPhone, LuSend } from "react-icons/lu";
import { Reveal } from "../../components/motion";
import { EASE } from "../../lib/ease";
import "./style.css";

const EMAIL = "Shifra@gemail.com";
const FIELDS = ["name", "email", "subject", "message"];

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please tell us your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!/^\S+@\S+\.\S+$/.test(v.email.trim()))
    e.email = "That email doesn't look right — check for typos.";
  if (!v.subject.trim()) e.subject = "Add a short subject.";
  if (v.message.trim().length < 10)
    e.message = "Write a few words so we can help (10 characters minimum).";
  return e;
}

function Field({ id, label, error, children }) {
  return (
    <div className={`field ${error ? "field--error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            className="field__error"
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);

  const errors = validate(values);
  const shown = (k) => (touched[k] ? errors[k] : undefined);

  const bind = (k) => ({
    id: k,
    name: k,
    value: values[k],
    "aria-invalid": Boolean(shown(k)),
    "aria-describedby": shown(k) ? `${k}-error` : undefined,
    onChange: (e) => {
      setSent(false);
      setValues((v) => ({ ...v, [k]: e.target.value }));
    },
    onBlur: () => setTouched((t) => ({ ...t, [k]: true })),
  });

  const onSubmit = (e) => {
    e.preventDefault();
    const firstBad = FIELDS.find((k) => errors[k]);
    if (firstBad) {
      setTouched({ name: true, email: true, subject: true, message: true });
      document.getElementById(firstBad)?.focus();
      return;
    }
    // There is no backend yet, so hand the message to the visitor's mail app.
    const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
    window.location.assign(
      `mailto:${EMAIL}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`,
    );
    setSent(true);
  };

  return (
    <section className="contact">
      <Helmet>
        <title>Shifra - Contact</title>
      </Helmet>

      <div className="container">
        <Reveal className="contact__head" y={20}>
          <span className="eyebrow">Contact</span>
          <h1>
            Get in <span className="mark">Touch</span>
          </h1>
          <p>Have a question or want to learn more? We&apos;d love to hear from you.</p>
        </Reveal>

        <div className="contact__body">
          <Reveal className="contact__info on-dark" y={32} delay={0.05}>
            <h2>Talk to us</h2>
            <ul>
              <li>
                <span className="contact__icon"><LuMail /></span>
                <div>
                  <h3>Email</h3>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </div>
              </li>
              <li>
                <span className="contact__icon"><LuPhone /></span>
                <div>
                  <h3>Phone</h3>
                  <a href="tel:+970591234567">+970 59 123 4567</a>
                </div>
              </li>
              <li>
                <span className="contact__icon"><LuMapPin /></span>
                <div>
                  <h3>Location</h3>
                  <p>Gaza, Palestine</p>
                </div>
              </li>
            </ul>

            <ul className="contact__socials">
              {[
                ["Facebook", FaFacebookF],
                ["Twitter", FaTwitter],
                ["Instagram", FaInstagram],
                ["LinkedIn", FaLinkedinIn],
              ].map(([label, Icon]) => (
                <li key={label}>
                  <a href="#" aria-label={label}>
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="form" className="contact__form" y={32} delay={0.12} onSubmit={onSubmit} noValidate>
            <div className="contact__row">
              <Field id="name" label="Full Name" error={shown("name")}>
                <input type="text" placeholder="John Doe" autoComplete="name" {...bind("name")} />
              </Field>
              <Field id="email" label="Email" error={shown("email")}>
                <input type="email" placeholder="john@example.com" autoComplete="email" {...bind("email")} />
              </Field>
            </div>
            <Field id="subject" label="Subject" error={shown("subject")}>
              <input type="text" placeholder="How can we help?" {...bind("subject")} />
            </Field>
            <Field id="message" label="Message" error={shown("message")}>
              <textarea rows="6" placeholder="Write your message here..." {...bind("message")} />
            </Field>

            <button type="submit" className="btn btn--lg contact__submit">
              Send Message <LuSend />
            </button>

            <AnimatePresence>
              {sent && (
                <motion.p
                  className="contact__sent"
                  role="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <LuCircleCheck aria-hidden />
                  <span>
                    Your email app should open with the message ready to send. If
                    nothing happens, write to us directly at{" "}
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                  </span>
                </motion.p>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
