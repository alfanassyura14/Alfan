import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import porto1Img from "../assets/porto1.png";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const containerRef = useRef(null);

  const projectList = [
    {
      title: "StudioBook - Booking Management",
      description: "A comprehensive booking management system for studios, featuring real-time scheduling, user-friendly interfaces, and robust backend support.",
      image: porto1Img,
      tags: ["Laravel", "Tailwind"],
      githubUrl: "#",
      demoUrl: "#",
      demoLabel: "Live Demo",
      demoIcon: "launch",
    },
    {
      title: "Traffic Light Detection",
      description: "Advanced computer vision model capable of detecting and classifying traffic lights in dynamic urban environments.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfWdp1lcXFGBn72yLeci5HkNvuYTcgMJtTqQMa8zw4B8FkwaG0CA_R_8hESWMoyd1b9W0jEb8RYEkKM3l7Xn5O3syFURjsUpUO8qF5CEz55QSnNafWzUrLJN7i3-MVPUYMejwMleeRc4XIPqj-rnxbOSKqhI_pr9ToTYLbTpKBtCLjBpSXdSayU3NFHY2UAxuoX-_1NshwClrJTDQbgpyiWnogfVXQ_0TQ2JbtV8w89J6nz0HDsg",
      tags: ["Python", "OpenCV"],
      githubUrl: "#",
      demoUrl: "#",
      demoLabel: "Demo",
      demoIcon: "play_circle",
    },
    {
      title: "Data Analysis Dashboard",
      description: "Interactive business intelligence dashboard providing deep insights into sales trends and operational efficiency.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmZC2yhM3VPIjPeGb6MQM1IbzoDkS9vDTCg1kT4zYB0B1HF0QL6nqkrgRc8aCSHdwyDP0GnMFcBpsqqhkwjp85vacZ9U3k_AKAUxBVlMlzhlhhbNFII47qECootCR8OymZzCylUuiS44DAPBhmejA6oTVr0jqyyOHQb4ZghBCpjmaBIiBtSEzUJPHO-1X1mwyFbMfZIQ3v7F-XycmchnfX5mf2hoBvaFivN3Wt1OTUpWcQ27RtYA",
      tags: ["Excel", "PowerBI"],
      githubUrl: "#",
      demoUrl: "#",
      demoLabel: "Live Link",
      demoIcon: "bar_chart",
      isCaseStudy: true,
    },
  ];

  useGSAP(
    () => {
      // Staggered entrance for project cards triggered by the container
      gsap.fromTo(
        ".project-card-anim",
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          immediateRender: false,
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="section-padding bg-surface-container text-left overflow-hidden"
      id="projects"
    >
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div className="space-y-2">
            <h2 className="font-headline-md text-headline-md text-on-surface">Featured Projects</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              A selection of my best work in development and data.
            </p>
          </div>
          <a
            className="text-[#6366F1] font-label-md hover:underline inline-flex items-center gap-2"
            href="#"
          >
            View all projects{" "}
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((project, index) => (
            <div
              key={index}
              className="project-card-anim glass-card rounded-2xl overflow-hidden group cursor-pointer hover:-translate-y-2.5 transition-all duration-300"
            >
              <div className="h-56 relative overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt={project.title}
                  src={project.image}
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-3 py-1 bg-surface-container/80 backdrop-blur-md rounded-full font-label-md text-label-md text-on-surface border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-stack-lg space-y-4">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  {project.title}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                  {project.description}
                </p>
                <div className="flex items-center gap-6 pt-4 border-t border-white/5">
                  <a
                    className="flex items-center gap-1 font-label-md text-label-md text-primary hover:text-secondary transition-colors"
                    href={project.githubUrl}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {project.isCaseStudy ? "database" : "code"}
                    </span>{" "}
                    {project.isCaseStudy ? "Case Study" : "GitHub"}
                  </a>
                  <a
                    className="flex items-center gap-1 font-label-md text-label-md text-primary hover:text-secondary transition-colors"
                    href={project.demoUrl}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {project.demoIcon}
                    </span>{" "}
                    {project.demoLabel}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
