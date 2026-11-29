'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add form submission logic here
  };

  return (
    <>
      <Navbar />

      <main className="bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
        {/* Hero */}
        <section className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h1 className="text-5xl sm:text-6xl font-bold">Get In Touch</h1>
            <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
              Have questions or feedback? We'd love to hear from you.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Contact Info */}
              <div className="space-y-6">
                {[
                  {
                    icon: '📧',
                    title: 'Email',
                    info: 'hello@flaner.com',
                  },
                  {
                    icon: '📱',
                    title: 'Phone',
                    info: '+1 (212) 555-0123',
                  },
                  {
                    icon: '📍',
                    title: 'Office',
                    info: 'New York, NY 10001',
                  },
                ].map((item, i) => (
                  <div key={i} className="bg-white rounded-2xl p-6 border border-gray-200/50">
                    <div className="text-4xl mb-3">{item.icon}</div>
                    <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.info}</p>
                  </div>
                ))}

                {/* Social Links */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200/50">
                  <h3 className="font-semibold text-gray-900 mb-4">Follow Us</h3>
                  <div className="flex gap-3">
                    {['Twitter', 'Instagram', 'Facebook'].map((social) => (
                      <a
                        key={social}
                        href="#"
                        className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-indigo-600 hover:from-indigo-600 hover:to-purple-600 hover:text-white transition-all"
                      >
                        {social[0]}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl p-8 border border-gray-200/50">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        label="Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                      />
                      <Input
                        label="Email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                      />
                    </div>

                    <Input
                      label="Subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can we help?"
                      required
                    />

                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        Message
                        <span className="text-red-500 ml-1">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us more..."
                        rows={5}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 hover:border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-lg outline-none transition-all resize-none"
                      />
                    </div>

                    <Button type="submit" fullWidth>
                      Send Message
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-white border-y border-gray-200/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Frequently Asked Questions</h2>

            <div className="space-y-4">
              {[
                {
                  q: 'How do I list my gallery on Flaner?',
                  a: 'Contact us at hello@flaner.com with details about your gallery. We review and curate all listings.',
                },
                {
                  q: 'Is Flaner free to use?',
                  a: 'Yes! Browsing galleries and artists is completely free. Premium features coming soon.',
                },
                {
                  q: 'How often is the gallery information updated?',
                  a: 'We update gallery information regularly. Contact us if you notice any outdated information.',
                },
                {
                  q: 'Can I book gallery visits through Flaner?',
                  a: 'Yes! You can contact galleries directly through our platform or visit their websites.',
                },
              ].map((faq, i) => (
                <div key={i} className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100/50">
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                  <p className="text-gray-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
