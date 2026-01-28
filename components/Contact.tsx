
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-6xl font-black mb-8">Let's build <br/><span className="gradient-text">something great</span>.</h2>
              <p className="text-lg text-slate-400 mb-12 max-w-md">
                Interested in working together or just want to say hi? Feel free to reach out. I'm always open to new projects and creative collaborations.
              </p>

              <div className="space-y-8">
                <a href="mailto:parimalpatel5329@gmail.com" className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                    <i className="fa-solid fa-envelope text-xl"></i>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Email Me</p>
                    <p className="text-lg font-bold group-hover:text-indigo-400 transition-colors">parimalpatel5329@gmail.com</p>
                  </div>
                </a>

                <a href="tel:+917202806869" className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-400 group-hover:bg-green-500 group-hover:text-white transition-all">
                    <i className="fa-solid fa-phone text-xl"></i>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Call Me</p>
                    <p className="text-lg font-bold group-hover:text-green-400 transition-colors">+91 7202806869</p>
                  </div>
                </a>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 transition-all">
                    <i className="fa-solid fa-location-dot text-xl"></i>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Based In</p>
                    <p className="text-lg font-bold">Valsad, Gujarat, India</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex gap-4">
                <a href="#" className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-xl hover:bg-indigo-600 transition-all">
                  <i className="fa-brands fa-linkedin-in"></i>
                </a>
                <a href="#" className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-xl hover:bg-slate-700 transition-all">
                  <i className="fa-brands fa-github"></i>
                </a>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 md:p-12 relative overflow-hidden">
               {submitted ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                    <i className="fa-solid fa-check"></i>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Message Received!</h3>
                  <p className="text-slate-400">Thank you for reaching out. I'll get back to you shortly.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-8 text-indigo-400 font-bold hover:underline">Send another message</button>
                </div>
               ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400">Full Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-colors"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400">Email Address</label>
                    <input
                      required
                      type="email"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-colors"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400">Message</label>
                    <textarea
                      required
                      rows={5}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-colors resize-none"
                      placeholder="Tell me about your project..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>
                  <button
                    disabled={isSubmitting}
                    type="submit"
                    className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <i className="fa-solid fa-circle-notch animate-spin"></i>
                    ) : (
                      <>Send Message <i className="fa-solid fa-paper-plane"></i></>
                    )}
                  </button>
                </form>
               )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
