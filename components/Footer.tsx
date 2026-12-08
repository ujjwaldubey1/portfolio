import { Github, Linkedin, Mail, MessageCircle, Twitter } from "lucide-react";
import { site } from "@/lib/site";

const links = [
  { icon: Mail, label: site.email, href: site.links.email },
  {
    icon: Linkedin,
    label: "linkedin.com/in/ujjwal-dubey-667909255",
    href: site.links.linkedin,
  },
  {
    icon: Github,
    label: "github.com/ujjwaldubey1",
    href: site.links.github,
  },
  {
    icon: Twitter,
    label: "x.com/ujjwal07dubey",
    href: site.links.x,
  },
  {
    icon: MessageCircle,
    label: `Discord ${site.links.discord}`,
    href: undefined,
  },
] as const;

export function Footer() {
  return (
    <footer id="contact" className="border-t border-line bg-ink text-white">
      <div className="section-shell py-16 md:py-20">
        <a href="#top" className="text-[22px] font-bold tracking-tight">
          {site.firstName}
          <span className="text-accent">.</span>
        </a>
        <h2 className="mt-6 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
          Let’s build AI systems and GTM engines that convert.
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={site.links.email} className="btn-primary bg-white text-ink hover:bg-white/90">
            Get Started
          </a>
          <a
            href={site.resumePath}
            download
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Download resume
          </a>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {links.map(({ icon: Icon, label, href }) => {
            const content = (
              <>
                <Icon size={16} className="mt-0.5 shrink-0 text-white/55" aria-hidden />
                <span>{label}</span>
              </>
            );

            if (!href) {
              return (
                <li key={label} className="inline-flex items-start gap-3 text-sm font-medium text-white/80">
                  {content}
                </li>
              );
            }

            return (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                  className="inline-flex items-start gap-3 text-sm font-medium text-white/80 transition hover:text-white"
                >
                  {content}
                </a>
              </li>
            );
          })}
        </ul>

        <p className="mt-14 text-sm font-medium text-white/40">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
