import { useState } from "react";
import { Helmet } from "react-helmet-async";
import PageIntro from "../components/ui/PageIntro";
import MagneticButton from "../components/ui/MagneticButton";
import "./contact.css";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <Helmet>
        <title>Book an Appointment - LUXORA</title>
      </Helmet>
      <PageIntro
        eyebrow="Appointment"
        title="Visit the atelier, or bring it to your screen."
        lead="Appointments run 45 minutes, private, one client at a time. Virtual consultations are available for anyone outside our city."
        image="https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1200&q=82"
        imageAlt="Bright private jewellery atelier appointment setting"
      />

      <div className="contact__grid">
        <form className="contact__form" onSubmit={handleSubmit}>
          {sent ? (
            <p className="contact__success">
              Request received - a concierge will confirm your time within one business day.
            </p>
          ) : (
            <>
              <div className="contact__row">
                <label>
                  Name
                  <input type="text" required />
                </label>
                <label>
                  Email
                  <input type="email" required />
                </label>
              </div>
              <label>
                Interested in
                <select defaultValue="Engagement Ring">
                  <option>Engagement Ring</option>
                  <option>Custom Piece</option>
                  <option>Repair or Service</option>
                  <option>Just Browsing</option>
                </select>
              </label>
              <label>
                Message
                <textarea rows={4} placeholder="Tell us what you have in mind" />
              </label>
              <MagneticButton variant="solid">Request Appointment</MagneticButton>
            </>
          )}
        </form>

        <div className="contact__info">
          <div className="contact__map" aria-hidden="true">
            <span>Atelier - 14 Rue de la Paix</span>
          </div>
          <ul>
            <li><strong>Phone</strong><a href="tel:+18005551212">+1 (800) 555-1212</a></li>
            <li><strong>Email</strong><a href="mailto:concierge@luxora.com">concierge@luxora.com</a></li>
            <li><strong>WhatsApp</strong><a href="#" data-cursor="link">Message us</a></li>
            <li><strong>Hours</strong><span>Tue-Sat, 10am-6pm, by appointment</span></li>
          </ul>
        </div>
      </div>
    </>
  );
}
