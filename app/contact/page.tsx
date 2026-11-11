import type { Metadata } from "next";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "Contact | Immediate Nextgen",
  description:
    "Questions about the Immediate Nextgen trading bot? Our support team replies within 24 hours.",
  alternates: {
    canonical: "https://immediatenext-gen.net/contact/",
  },
};

export default function ContactPage() {
  return (
    <main id="top">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Talk To The Immediate Nextgen Team</h1>
          <p className="page-sub">
            Questions about the bot, your account, or the markets? Send us a
            message and our team will reply within 24 hours.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-left">
            <h2 className="h2">We Reply Within 24 Hours</h2>
            <p className="contact-lede">
              Pick the channel you prefer. Our support team is online six days
              a week and replies to every message in order.
            </p>
            <ul className="contact-list">
              <li className="contact-item">
                <span className="contact-key">Email</span>
                <a
                  className="contact-value"
                  href="mailto:support@immediatenextgen.com"
                >
                  support@immediatenextgen.com
                </a>
              </li>
              <li className="contact-item">
                <span className="contact-key">Telegram</span>
                <a
                  className="contact-value"
                  href="https://t.me/ImmediateNextgen"
                >
                  @ImmediateNextgen
                </a>
              </li>
              <li className="contact-item">
                <span className="contact-key">WhatsApp</span>
                <span className="contact-value">+61 412 345 678</span>
              </li>
              <li className="contact-item">
                <span className="contact-key">Support Hours</span>
                <span className="contact-value">
                  Monday To Saturday, 9 AM To 6 PM
                </span>
              </li>
            </ul>
          </div>

          <div className="contact-form-side">
            <div className="contact-form-wrap">
              <SignupForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
