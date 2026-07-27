import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ email: '', contact: '', service: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };


  
  
  
  return (
    <section className="quality">
      <div className="section quality__inner">
        
        <h2>
          Quality Assurance
          </h2>
        <p>
          Every product undergoes strict quality checks to ensure precision, durability, and
          compliance with client specifications. Our commitment to excellence ensures reliable
          performance and complete customer satisfaction.
        </p>
        <ul className="quality__list">
          <li>Precision Inspection</li>
          <li>High-Quality Standards</li>
          <li>Accurate Measurements</li>
          <li>Timely Delivery</li>
        </ul>
      </div>

      <div id="contact" className="section contact">
        <div className="contact__card">
          <h2>Contact us</h2>

          <div className="contact__grid">
            <div className="contact__info">
              <div className="contact__row">
                <strong>Phone :</strong>
                <span>98984 84424, 96621 73210</span>
              </div>
              <div className="contact__row">
                <strong>Email :</strong>
                <span>mnengineering2000@gmail.com</span>
              </div>
              <div className="contact__row">
                <strong>Address :</strong>
                <span>
                  Plot No. 705/2, Zone F/12, Phase- 4, GIDC, VU Nagar, Vitthal Udyognagar, Anand,
                  Gujarat - 388121, India
                </span>
              </div>
              <div className="contact__row">
                <strong>Business Hours</strong>
                <span>Monday – Saturday, 9:00 AM – 6:00 PM</span>
              </div>
            </div>

            <form className="contact__form" onSubmit={handleSubmit}>
              <h3>Send Us an Enquiry</h3>

              <label className="field">
                <span>Email :</span>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                />
              </label>

              <label className="field">
                <span>Contact :</span>
                <input
                  type="tel"
                  name="contact"
                  required
                  value={form.contact}
                  onChange={handleChange}
                />
              </label>

              <label className="field">
                <span>Service Required :</span>
                <input
                  type="text"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                />
              </label>

              <button type="submit" className="contact__submit">
                Request an Inquiry
              </button>

              {sent && <p className="contact__sent">Thanks — we'll be in touch shortly.</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
