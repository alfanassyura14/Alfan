import React, { useState, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const containerRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, message } = formData;
    const subject = encodeURIComponent(`Let's Collaborate | ${name}`);
    const body = encodeURIComponent(`
Name: ${name}
Email: ${email}

Message:
${message}
    `);

    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=alfanassyura@gmail.com&su=${subject}&body=${body}`,
      "_blank"
    );
  };

  useGSAP(
    () => {
      // Entrance animation for contact card triggered by static containerRef
      gsap.from(".contact-card-anim", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="section-padding relative overflow-hidden text-left" id="contact">
      <div className="max-w-4xl mx-auto px-gutter relative z-10">
        <div className="contact-card-anim glass-card p-10 md:p-16 rounded-[2.5rem] border border-white/10">
          <div className="text-center mb-12 space-y-4">
            <h2 className="font-headline-md text-headline-md text-on-surface">Let's Collaborate</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto">
              Have a project in mind or just want to say hi? I'm always open to discussing new opportunities.
            </p>
          </div>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-label-md text-label-md text-on-surface-variant">Full Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-[#0F172A] border-white/10 rounded-xl px-4 py-3 text-on-surface focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] transition-all outline-none"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="font-label-md text-label-md text-on-surface-variant">Email Address</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-[#0F172A] border-white/10 rounded-xl px-4 py-3 text-on-surface focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] transition-all outline-none"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="font-label-md text-label-md text-on-surface-variant">Message</label>
              <textarea
                id="message"
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-[#0F172A] border-white/10 rounded-xl px-4 py-3 text-on-surface focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] transition-all outline-none"
                placeholder="Tell me about your project..."
                rows="4"
              />
            </div>
            <button
              className="w-full py-4 bg-[#6366F1] text-white font-bold rounded-xl glow-button flex items-center justify-center gap-2"
              type="submit"
            >
              Send Message <span className="material-symbols-outlined">send</span>
            </button>
          </form>
          
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-wrap justify-center gap-8">
            <a
              className="flex items-center gap-2 text-on-surface-variant hover:text-secondary transition-colors"
              href="mailto:alfanassyura@gmail.com"
            >
              <span className="material-symbols-outlined">mail</span> alfanassyura@gmail.com
            </a>
            <div className="flex gap-6">
              <a
                className="w-10 h-10 flex items-center justify-center rounded-full glass-card hover:text-secondary"
                href="https://www.linkedin.com/in/alfanzuhdiassyura/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="material-symbols-outlined">link</span>
              </a>
              <a
                className="w-10 h-10 flex items-center justify-center rounded-full glass-card hover:text-secondary"
                href="https://github.com/alfanassyura14"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="material-symbols-outlined">terminal</span>
              </a>
              <a
                className="w-10 h-10 flex items-center justify-center rounded-full glass-card hover:text-secondary"
                href="#"
              >
                <span className="material-symbols-outlined">share</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* Decorative bg */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#6366F1]/5 blur-[120px] rounded-full -mb-64 -mr-64"></div>
    </section>
  );
}
