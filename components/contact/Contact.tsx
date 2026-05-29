import { Linkedin, Mail, MessageCircle, Twitter } from "lucide-react";
import { TransmissionBg } from "./TransmissionBg";

const links = [
  {
    icon: Mail,
    label: "ujjwal07dubey@gmail.com",
    href: "mailto:ujjwal07dubey@gmail.com",
  },
  {
    icon: MessageCircle,
    label: "discord: ujjwal_43859",
    href: "https://discord.com/users/ujjwal_43859",
  },
  {
    icon: Twitter,
    label: "x.com/ujjwal07dubey",
    href: "https://x.com/ujjwal07dubey",
  },
  {
    icon: Linkedin,
    label: "linkedin: ujjwal-dubey-667909255",
    href: "https://www.linkedin.com/in/ujjwal-dubey-667909255",
  },
];

export function Contact() {
  return (
    <section id="signal" className="relative overflow-hidden section-pad">
      <TransmissionBg />
      <div className="relative z-10 mx-auto w-full max-w-4xl space-y-8 rounded-xl border border-[#e05c2a]/35 bg-black/35 p-8 md:p-10">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#f5c97a]/80">
          Send a Signal
        </p>
        <h2 className="text-4xl font-semibold md:text-6xl">
          Open channel. No middlemen.
        </h2>

        <div className="space-y-4 font-mono">
          {links.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
              className="glow-hover inline-flex items-center gap-3 text-[#f0ede8]/85 transition"
            >
              <Icon size={16} className="text-[#e05c2a]" />
              <span>&gt; {label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
