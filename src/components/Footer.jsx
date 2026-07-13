import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-white/10 text-left">
      <div className="flex flex-col md:flex-row justify-between items-center gap-stack-md px-gutter py-stack-lg max-w-container-max mx-auto">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-headline-sm text-headline-sm font-bold text-on-surface">
            Alfan Zuhdi Assyura
          </span>
          <p className="font-label-md text-label-md text-on-surface-variant">
            © 2024 Alfan Zuhdi Assyura. Built with Precision.
          </p>
        </div>
        <div className="flex gap-8 items-center">
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors"
            href="https://github.com/alfanassyura14"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors"
            href="https://www.linkedin.com/in/alfanzuhdiassyura/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors inline-flex items-center gap-1"
            href="#home"
          >
            Back to Top{" "}
            <span className="material-symbols-outlined text-[14px]">arrow_upward</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
