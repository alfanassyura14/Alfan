import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const containerRef = useRef(null);

  const skillList = [
    { name: "Laravel", category: "Framework", icon: "developer_board" },
    { name: "PHP", category: "Language", icon: "integration_instructions" },
    { name: "Python", category: "Data Science", icon: "code" },
    { name: "Tailwind", category: "UI Styling", icon: "css" },
    { name: "SQL", category: "Database", icon: "database" },
    { name: "OpenCV", category: "Computer Vision", icon: "visibility" },
    { name: "Excel", category: "Analysis", icon: "table_chart" },
    { name: "PowerBI", category: "Visuals", icon: "analytics" },
  ];

  useGSAP(
    () => {
      // Staggered entrance for skill cards triggered by the container
      gsap.fromTo(
        ".skill-card-anim",
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          immediateRender: false,
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="section-padding text-center overflow-hidden" id="skills">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="text-center mb-16 space-y-2">
          <h2 className="font-headline-md text-headline-md text-on-surface">Technical Arsenal</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Tools and technologies I use to build digital excellence.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-stack-md">
          {skillList.map((skill, index) => (
            <div
              key={index}
              className="skill-card-anim glass-card p-stack-lg rounded-xl flex flex-col items-center gap-4 text-center group cursor-pointer hover:scale-105 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#6366F1]/10 group-hover:bg-[#6366F1]/20 transition-colors">
                <span className="material-symbols-outlined text-[#6366F1]">
                  {skill.icon}
                </span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  {skill.name}
                </h3>
                <p className="font-label-md text-label-md text-on-surface-variant">
                  {skill.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
