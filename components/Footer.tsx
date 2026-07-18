import Link from "next/link";
import { Logo } from "@/components/Logo";
import { StoreBadges } from "@/components/StoreBadges";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-black">
      <div className="bg-brand-red px-4 py-8 text-center sm:px-6">
        <p className="text-xl font-bold uppercase tracking-wide text-white sm:text-2xl md:text-3xl">
          Your safety is just one tap away.
        </p>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-md text-sm font-semibold uppercase tracking-wider text-white/70">
            {site.slogan}
          </p>
          <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-white">
            Download InstaHelp Today!
          </p>
          <StoreBadges className="mt-4" />
        </div>

        <div className="space-y-4 text-sm text-white/80">
          <p>
            <span className="font-semibold text-white">Phone:</span>{" "}
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-brand-red">
              {site.phone}
            </a>
          </p>
          <p>
            <span className="font-semibold text-white">Email:</span>{" "}
            <a href={`mailto:${site.email}`} className="hover:text-brand-red">
              {site.email}
            </a>
          </p>
          <p>
            <span className="font-semibold text-white">Web:</span>{" "}
            <a href={site.websiteUrl} className="hover:text-brand-red">
              {site.website}
            </a>
          </p>
          <div className="flex items-center gap-4 pt-2">
            <span className="text-xs font-bold uppercase tracking-wide text-white">
              Follow us
            </span>
            <a href={site.social.facebook} className="hover:text-brand-red" aria-label="Facebook">
              Facebook
            </a>
            <a href={site.social.instagram} className="hover:text-brand-red" aria-label="Instagram">
              Instagram
            </a>
            <a href={site.social.tiktok} className="hover:text-brand-red" aria-label="TikTok">
              TikTok
            </a>
          </div>
          <div className="flex flex-wrap gap-4 pt-2 text-xs uppercase tracking-wide text-white/60">
            <Link href="/how-it-works" className="hover:text-white">
              How it works
            </Link>
            <Link href="/pricing" className="hover:text-white">
              Pricing
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs uppercase tracking-wide text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>Available 24/7</p>
          <p>South Africa Wide</p>
          <p>© {new Date().getFullYear()} InstaHelp</p>
        </div>
      </div>
    </footer>
  );
}
