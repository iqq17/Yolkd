import {
  Logo,
  VisaIcon,
  MastercardIcon,
  AmexIcon,
  PaypalIcon,
  ApplePayIcon,
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
} from "./icons";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "Yolkd Cooker", href: "#product" },
      { label: "How It Works", href: "#how" },
      { label: "Features", href: "#features" },
      { label: "Reviews", href: "#reviews" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Shipping", href: "#" },
      { label: "Track Order", href: "#" },
      { label: "Contact", href: "mailto:hello@yolkd.com" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Story", href: "#" },
      { label: "Sustainability", href: "#" },
      { label: "Press", href: "#" },
      { label: "Careers", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Logo className="text-cream" />
            <p className="mt-4 text-sm leading-relaxed text-cream/55">
              Precision egg cooking, designed in the spirit of the modern
              kitchen. Perfect eggs, every time.
            </p>
            <div className="mt-6 flex gap-3">
              {[InstagramIcon, FacebookIcon, YoutubeIcon].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-gold hover:text-gold"
                  aria-label="Social link"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-700 uppercase tracking-[0.2em] text-cream/90">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-cream/55 transition-colors hover:text-gold"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-cream/10 pt-8 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <VisaIcon />
            <MastercardIcon />
            <AmexIcon />
            <PaypalIcon />
            <ApplePayIcon />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-cream/45">
            <a href="#" className="hover:text-cream">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-cream">
              Terms of Service
            </a>
            <a href="#" className="hover:text-cream">
              Refund Policy
            </a>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-cream/40">
          © {new Date().getFullYear()} Yolkd Kitchen. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
