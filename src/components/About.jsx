import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      // Left side badges slide in from left
      gsap.from(".about-left-anim", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        x: -50,
        duration: 0.8,
        ease: "power3.out",
      });

      // Right side text items slide/fade up
      gsap.from(".about-right-item", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="section-padding bg-surface-container-low text-left overflow-hidden"
      id="about"
    >
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Badges */}
          <div className="about-left-anim relative order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center">
                <span className="font-headline-md text-headline-md text-secondary block">Laravel</span>
                <span className="font-label-md text-label-md text-on-surface-variant">Backend Core</span>
              </div>
              <div className="glass-card p-6 rounded-2xl mt-8 flex flex-col items-center justify-center text-center">
                <span className="font-headline-md text-headline-md text-primary block">Python</span>
                <span className="font-label-md text-label-md text-on-surface-variant">Data Engine</span>
              </div>
            </div>
          </div>
          
          {/* Right Text Content */}
          <div className="space-y-stack-md order-1 lg:order-2">
            <h2 className="about-right-item font-headline-md text-headline-md text-on-surface">
              More Than a Job Title
            </h2>
            <p className="about-right-item font-body-lg text-body-lg text-on-surface-variant">
              Throughout my career, I've worked across logistics, procurement, IT support, data analytics, and system implementation. Each role has strengthened a different aspect of my expertise—from understanding business operations to implementing technology that improves them.
            </p>
            <p className="about-right-item font-body-md text-body-md text-on-surface-variant/80">
              Today, I focus on helping organizations streamline processes, leverage data for better decisions, and successfully adopt digital solutions.
            </p>
            <div className="about-right-item flex gap-stack-md pt-4 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#6366F1]">terminal</span>
                <span className="font-label-md text-label-md">Laravel</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#6366F1]">data_object</span>
                <span className="font-label-md text-label-md">PHP</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#6366F1]">psychology</span>
                <span className="font-label-md text-label-md">Python</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
