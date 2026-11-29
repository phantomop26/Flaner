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
  };

  return (
    <>
      <Navbar />

      <main className="bg-white min-h-screen">
        {/* Hero */}
        <section className="border-b border-neutral-200 py-20 px-6">
          <div className="max-w-7xl mx-auto text-center space-y-6">
            <h1 className="text-32 font-medium text-neutral-900">Get in touch</h1>
            <p className="text-16 text-neutral-600 max-w-2xl mx-auto">
              Have questions or feedback? We'd love to hear from you.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Contact Info */}
              <div className="space-y-6">
                {[
                  {
                    title: 'Email',
                    info: 'hello@flaner.com',
                  },
                  {
                    title: 'Phone',
                    info: '+1 (212) 555-0123',
                  },
                  {
                    title: 'Office',
                    info: 'New York, NY 10001',
                  },
                ].map((item, i) => (
                  <div key={i} className="border-b border-neutral-200 pb-6">
                    <p className="text-14 text-neutral-400 mb-2">{item.title}</p>
                    <p className="text-16 text-neutral-900">{item.info}</p>
                  </div>
                ))}

                {/* Social Links */}
                <div className="pt-6">
                  <p className="text-14 text-neutral-400 mb-4">Follow us</p>
                  <div className="flex gap-3">
                    {['Twitter', 'Instagram', 'Facebook'].map((social) => (
                      <a
                        key={social}
                        href="#"
                        className="w-10 h-10 border border-neutral-200 hover:border-neutral-900 flex items-center justify-center text-neutral-600 hover:text-neutral-900 transition-colors"
                      >
                        {social[0]}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="space-y-6">
                  <h2 className="text-20 font-medium text-neutral-900">Send us a message</h2>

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
                      <label className="block text-14 text-neutral-400 mb-2">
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
                        className="w-full px-4 py-3 border border-neutral-200 hover:border-neutral-300 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 outline-none transition-colors resize-none text-16 text-neutral-900"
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
        <section className="py-20 px-6 border-t border-neutral-200">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-24 font-medium text-neutral-900 text-center mb-12">Frequently asked questions</h2>

            <div className="space-y-6">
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
                <div key={i} className="border-b border-neutral-200 pb-6 last:border-0">
                  <h3 className="font-medium text-neutral-900 mb-2">{faq.q}</h3>
                  <p className="text-16 text-neutral-600">{faq.a}</p>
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
