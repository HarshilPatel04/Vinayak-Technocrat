import { useState } from "react";
import { FiSend } from "react-icons/fi";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      id="contact-form"
      className="bg-neutral pt-40 md:pt-48 pb-20 px-4 font-inter"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-start">
        {/* Contact Form */}
        <div
          className="bg-white p-6 sm:p-8 md:p-10 rounded-3xl shadow-xl w-full h-full"
          data-aos="fade-right"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-8 text-center">
            Get in <span className="text-accent">Touch</span>
          </h2>

          {submitted && (
            <div className="mb-4 px-4 py-3 bg-green-100 border border-green-300 text-green-800 rounded-xl text-center font-semibold transition-all duration-300">
              ✅ Thank you! Your message has been sent.
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 text-sm font-semibold text-primary">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-accent"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-semibold text-primary">Email Address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-accent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold text-primary">Subject</label>
              <input
                type="text"
                placeholder="What’s this about?"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold text-primary">Message</label>
              <textarea
                rows="5"
                placeholder="Write your message here..."
                className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-accent"
                required
              ></textarea>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="bg-primary text-white px-8 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-accent transition duration-300 hover:scale-105 shadow-md"
              >
                <FiSend className="text-lg" /> Send Message
              </button>
            </div>
          </form>
        </div>

        {/* Office Info + Map */}
        <div className="w-full flex flex-col justify-between gap-6 h-full" data-aos="fade-left">
          <div className="bg-white p-6 sm:p-8 md:p-10 rounded-3xl shadow-xl flex-1 h-full">
            <h3 className="text-xl font-bold text-primary mb-2">Visit Our Office</h3>
            <p className="text-secondary font-semibold">Vinayak Technocrat</p>
            <p className="text-secondary text-sm leading-relaxed mt-1 mb-4">
              219, Vinayak Complex, Atithi Gruh,<br />
              Opp. Manjalpur, Vaishnavdevi Society,<br />
              Manjalpur, Vadodara, Gujarat – 390011, India
            </p>
            <p className="text-secondary text-sm font-medium">📞 +91-98980-45166</p>
            <p className="text-secondary text-sm font-medium mb-4">📧 info@vinayaktechnocrat.com</p>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Vinayak+Technocrat,+219+Vinayak+Complex,+Atithi+Gruh,+Opp.+Manjalpur,+Vadodara,+Gujarat+390011"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-accent text-white px-5 py-2 rounded-full font-semibold hover:bg-primary transition"
            >
              Get Directions
            </a>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-xl flex-1 h-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3730.6007410559437!2d73.18756847533581!3d22.272650379706462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc5759d6fad1b%3A0xfccc3f98f7a829fd!2sVinayak%20Technocrat!5e1!3m2!1sen!2sde!4v1754408047762!5m2!1sen!2sde"
              width="100%"
              height="300"
              className="w-full border-none"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              title="Vinayak Technocrat Office Map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
