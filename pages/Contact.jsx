// Contact.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft, Send, Mail, MessageSquare, MapPin, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <div className="fixed inset-0 bg-gradient-to-br from-[#008080]/5 via-transparent to-[#FFA07A]/5 pointer-events-none" />
      
      <header className="sticky top-0 z-50 bg-[#121212]/80 backdrop-blur-xl border-b border-[#2A2A2A]">
        <div className="max-w-4xl mx-auto px-4 lg:px-6 py-4">
          <Link to={createPageUrl('Landing')} className="flex items-center gap-2 text-[#8A8A8A] hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 lg:px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-[#8A8A8A]">We'd love to hear from you</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-[#1E1E1E] rounded-2xl border border-[#2A2A2A] p-6">
              <h2 className="text-xl font-bold mb-6">Get in Touch</h2>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: 'Email', value: 'hello@iconnect.dev' },
                  { icon: MessageSquare, label: 'Support', value: 'support@iconnect.dev' },
                  { icon: MapPin, label: 'Location', value: 'San Francisco, CA' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-[#121212] rounded-xl">
                    <div className="w-10 h-10 rounded-xl bg-[#008080]/20 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-[#008080]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#6A6A6A]">{item.label}</p>
                      <p className="font-medium">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1E1E1E] rounded-2xl border border-[#2A2A2A] p-6">
              <h3 className="font-semibold mb-4">FAQ</h3>
              <div className="space-y-3 text-sm">
                <p className="text-[#8A8A8A]">• Response time: Usually within 24 hours</p>
                <p className="text-[#8A8A8A]">• For urgent issues, email support directly</p>
                <p className="text-[#8A8A8A]">• Check our <Link to={createPageUrl('Resources')} className="text-[#008080] hover:underline">Resources</Link> for self-help</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#1E1E1E] rounded-2xl border border-[#2A2A2A] p-6">
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                <p className="text-[#8A8A8A] mb-6">We'll get back to you soon.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2 bg-[#008080] text-white rounded-xl hover:bg-[#006666] transition-all"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-xl font-bold mb-4">Send a Message</h2>
                
                <div>
                  <label className="block text-sm text-[#8A8A8A] mb-2">Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-[#121212] border border-[#2A2A2A] rounded-xl text-white placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-[#8A8A8A] mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-[#121212] border border-[#2A2A2A] rounded-xl text-white placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-[#8A8A8A] mb-2">Subject</label>
                  <select className="w-full px-4 py-3 bg-[#121212] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#008080]">
                    <option>General Inquiry</option>
                    <option>Technical Support</option>
                    <option>Partnership</option>
                    <option>Feedback</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-[#8A8A8A] mb-2">Message</label>
                  <textarea
                    placeholder="How can we help?"
                    rows={5}
                    className="w-full px-4 py-3 bg-[#121212] border border-[#2A2A2A] rounded-xl text-white placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080] resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#008080] text-white font-medium rounded-xl hover:bg-[#006666] transition-all"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}