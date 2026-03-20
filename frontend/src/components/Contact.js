import React from 'react';

const Contact = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-cyan-50 to-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-black text-blue-900 text-center mb-12 bg-gradient-to-r from-blue-900 to-indigo-800 bg-clip-text text-transparent">
          CONTACT US
        </h1>

        {/* Intro */}
        <p className="text-xl md:text-2xl text-blue-900 text-center max-w-4xl mx-auto mb-16 leading-relaxed font-light">
          We'd love to hear from you! Whether you have a question, prayer request, or want to plan a visit,
          we're here to connect.
        </p>

        {/* Grid: Map + Contact Info + Form */}
        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left: Map + Details */}
          <div className="space-y-12">
            {/* Google Maps Embed */}
            <div className="rounded-3xl overflow-hidden shadow-2xl">

  <iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.036173421703!2d39.188315273669815!3d-6.765443993231253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c4f021a321401%3A0x1ec4b718ca1d29f!2sChanganyikeni%20Primary%20School!5e0!3m2!1sen!2stz!4v1767181623405!5m2!1sen!2stz"
  width="100%"
  height="450"
  style={{ border: 0 }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Casfeta Takwimu Ministry Location - Changanyikeni Area"  // ← This line fixes the warning
></iframe>
            </div>

            {/* Contact Details */}
            <div className="bg-white rounded-3xl shadow-xl p-10">
              <h3 className="text-3xl font-bold text-blue-900 mb-8">Visit Us</h3>
              <div className="space-y-6 text-lg text-gray-700">
                <p><strong>Service Times:</strong><br />Tuesday and Thursday Worship: 19:00 PM<br />Midweek Bible Study: Wednesday 7:00 PM</p>
                <p><strong>Location:</strong><br />[TAG SCT CHANGANYIKENI]<br />Tanzania</p>
                <p><strong>Phone:</strong><br />+254 7XX XXX XXX</p>
                <p><strong>Email:</strong><br />info@casfetatakwimu.org</p>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-white rounded-3xl shadow-2xl p-12">
            <h3 className="text-3xl font-bold text-blue-900 mb-8 text-center">Send Us a Message</h3>
            <form className="space-y-8">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-6 py-5 text-lg border-2 border-blue-200 rounded-2xl focus:border-orange-500 focus:outline-none transition-all shadow-sm"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-6 py-5 text-lg border-2 border-blue-200 rounded-2xl focus:border-orange-500 focus:outline-none transition-all shadow-sm"
                required
              />
              <input
                type="tel"
                placeholder="Your Phone (optional)"
                className="w-full px-6 py-5 text-lg border-2 border-blue-200 rounded-2xl focus:border-orange-500 focus:outline-none transition-all shadow-sm"
              />
              <textarea
                rows="6"
                placeholder="Your Message or Prayer Request"
                className="w-full px-6 py-5 text-lg border-2 border-blue-200 rounded-2xl focus:border-orange-500 focus:outline-none transition-all shadow-sm resize-none"
                required
              ></textarea>
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xl py-5 px-16 rounded-full shadow-2xl transition transform hover:scale-105"
                >
                  Send Message
                </button>
              </div>
            </form>
            <p className="text-center text-gray-600 mt-6 text-sm">
              We'll get back to you as soon as possible!
            </p>
          </div>

        </div>
{/* Follow Us on Social Media */}
<div className="mt-20 text-center">
  <h3 className="text-3xl font-bold text-blue-900 mb-8">Follow Us on Social Media</h3>
  <div className="flex justify-center space-x-10">
    {/* Instagram */}
    <a
      href="https://www.instagram.com/your_church_handle"  // ← Replace with your real IG link
      target="_blank"
      rel="noopener noreferrer"
      className="transform hover:scale-125 transition duration-300"
    >
      <img src="https://www.freeiconspng.com/uploads/new-instagram-icon-2.jpg" alt="Instagram" className="w-16 h-16" />
    </a>

    {/* WhatsApp */}
    <a
      href="https://wa.me/255XXXXXXXXX"  // ← Replace with your church WhatsApp number (international format, no +)
      target="_blank"
      rel="noopener noreferrer"
      className="transform hover:scale-125 transition duration-300"
    >
      <img src="https://toppng.com/uploads/preview/whatsapp-logo-png-3000x2000-11735764305m21dnoiobi.webp" alt="WhatsApp" className="w-16 h-16" />
    </a>

    {/* Facebook (optional) */}
    <a
      href="https://www.facebook.com/your_church_page"
      target="_blank"
      rel="noopener noreferrer"
      className="transform hover:scale-125 transition duration-300"
    >
      <img src="https://www.clipartmax.com/png/middle/185-1858942_facebook-facebook-logo-gif-transparent.png" alt="Facebook" className="w-16 h-16" />
    </a>

    {/* YouTube (optional) */}
    <a
      href="https://www.youtube.com/@your_channel"
      target="_blank"
      rel="noopener noreferrer"
      className="transform hover:scale-125 transition duration-300"
    >
      <img src="https://assets.stickpng.com/images/580b57fcd9996e24bc43c545.png" alt="YouTube" className="w-16 h-16" />
    </a>
  </div>

  <p className="text-lg text-gray-700 mt-8">
    Stay connected for daily inspiration, live streams, and updates!
  </p>
</div>
      </div>
    </section>
  );
};

export default Contact;