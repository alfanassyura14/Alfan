import React, { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import profileImg from "../assets/profile.png";

export default function Hero() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      // Entrance animations for text & buttons
      gsap.from(".hero-anim-item", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });

      // Entrance animation for profile photo container
      gsap.from(".hero-image-anim", {
        opacity: 0,
        scale: 0.95,
        y: 20,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.3,
      });

      // Infinite floating background shapes
      gsap.to(".bg-shape-1", {
        y: 24,
        x: -10,
        scale: 1.08,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".bg-shape-2", {
        y: -20,
        x: 12,
        scale: 1.12,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef }
  );

  return (
    <header
      ref={containerRef}
      className="relative min-h-screen flex items-center pt-24 overflow-hidden"
      id="home"
    >
      {/* Background Animated Backdrop */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
        <div className="bg-shape-1 absolute -top-24 right-6 h-72 w-72 rounded-full bg-[#6366F1]/15 blur-3xl" />
        <div className="bg-shape-2 absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-container-max mx-auto px-gutter grid grid-cols-1 lg:grid-cols-2 gap-stack-lg items-center w-full">
        {/* Left Section (Content) */}
        <div className="space-y-stack-md text-left">
          <div className="hero-anim-item inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            <span className="flex h-2 w-2 rounded-full bg-secondary"></span>
            <span className="font-label-md text-label-md text-secondary uppercase">Available for Hire</span>
          </div>
          
          <h1 className="hero-anim-item font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
            Turning Data into Insights <span className="text-[#6366F1]">Systems into Solutions</span>
          </h1>
          
          <p className="hero-anim-item font-body-lg text-body-lg text-on-surface-variant max-w-xl">
            Hi, I'm Alfan Zuhdi Assyura. A System Implementor, Data Analyst, and IT Professional passionate about transforming business processes into efficient digital solutions. I specialize in system implementation, data analytics, business intelligence, and IT support to help organizations make smarter, data-driven decisions.
          </p>
          
          <div className="hero-anim-item flex flex-wrap gap-4 pt-4">
            <a
              className="px-8 py-4 bg-[#6366F1] text-white font-bold rounded-xl glow-button text-center"
              href="https://www.linkedin.com/in/alfanzuhdiassyura/"
              target="_blank"
              rel="noopener noreferrer"
            >
              View My Resume
            </a>
            <a
              className="px-8 py-4 border border-[#6366F1] text-[#6366F1] font-bold rounded-xl hover:bg-[#6366F1]/10 transition-all active:scale-95 text-center"
              href="https://api.whatsapp.com/send/?phone=62895328239446&text&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
            >
              Let's Talk
            </a>
          </div>
        </div>
        
        {/* Right Section (Portrait) */}
        <div className="hero-image-anim hidden lg:block relative">
          <div className="relative z-10 w-full aspect-square glass-card rounded-[2rem] overflow-hidden group">
            <img
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt="Alfan Zuhdi Assyura Portrait"
              src={profileImg}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-40"></div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/20 blur-3xl rounded-full"></div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary/10 blur-3xl rounded-full"></div>
        </div>
      </div>
    </header>
  );
}
