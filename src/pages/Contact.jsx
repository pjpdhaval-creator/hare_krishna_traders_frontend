import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    console.log('Inquiry submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-secondary mb-4 italic">Get In <span className="text-primary italic">Touch</span></h1>
          <p className="text-gray-600 max-w-2xl mx-auto italic">Have a question or need a quote for your project? Fill out the form or reach us via phone/WhatsApp.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Details */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-secondary mb-8">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary"><Phone size={24} /></div>
                  <div>
                    <p className="text-sm text-gray-500 uppercase font-semibold">Call Us</p>
                    <p className="text-lg font-bold text-secondary">+91 93274 25016</p>
                    <p className="text-lg font-bold text-secondary">+91 92768 82081</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary"><Mail size={24} /></div>
                  <div>
                    <p className="text-sm text-gray-500 uppercase font-semibold">Email Us</p>
                    <p className="text-lg font-bold text-secondary">info@herkrishnatraders.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary"><MapPin size={24} /></div>
                  <div>
                    <p className="text-sm text-gray-500 uppercase font-semibold">Visit Us</p>
                    <p className="text-lg font-bold text-secondary leading-tight">Lakshmivadi Area, Near Market Yard, <br />Harekrusna Traders Building</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <a
                  href="https://wa.me/919327425016"
                  className="flex items-center justify-center space-x-3 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-green-500/30"
                >
                  <MessageSquare size={24} />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Google Map Placeholder */}
            <div className="h-[300px] w-full rounded-2xl overflow-hidden shadow-lg border border-gray-200">
              <iframe
                title="Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14742.6685834878!2d70.7812586!3d22.2858888!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDE3JzA5LjIiTiA3MMKwNDYnNTIuNSJF!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-gray-100 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-secondary mb-8">Send a Quick Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Phone Number</label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  placeholder="Enter mobile number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Message</label>
                <textarea
                  rows="5"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                  placeholder="Tell us about your requirements..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full btn-primary py-4 flex items-center justify-center space-x-3 text-lg"
              >
                <span>Send Message</span>
                <Send size={20} />
              </button>

              {submitted && (
                <div className="p-4 bg-green-50 text-green-700 rounded-lg text-center font-semibold animate-pulse border border-green-200">
                  Thank you! We will contact you shortly.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
