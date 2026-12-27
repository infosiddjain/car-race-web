import Link from "next/link";
import { site } from "../lib/site";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

export function SiteFooter() {
  const year = site.copyrightYear;
  return (
    <footer className="border-t border-line bg-bg-alt">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-dim">
            A small offline racing game for Android. No ads, no tracking.
          </p>
          <h3 className="mt-7 mb-3 text-xs font-semibold uppercase tracking-widest text-dim">Follow us</h3>
          <div>
            <SocialLinks />
          </div>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-dim">Game</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/#features" className="hover:text-primary-text">Features</Link></li>
            <li><Link href="/#daily" className="hover:text-primary-text">Daily Run</Link></li>
            <li><Link href="/#cars" className="hover:text-primary-text">Cars</Link></li>
            <li><Link href="/#how-to-play" className="hover:text-primary-text">How to play</Link></li>
            <li><Link href="/#faq" className="hover:text-primary-text">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-dim">Support</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/contact" className="hover:text-primary-text">Contact</Link></li>
            <li><Link href="/privacy" className="hover:text-primary-text">Privacy Policy</Link></li>
            <li>
              <a href={`mailto:${site.supportEmail}`} className="break-all text-dim hover:text-primary-text">
                {site.supportEmail}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-dim sm:flex-row sm:justify-between">
          <p>© {year} {site.name}. Developed by {site.developer}.</p>
        </div>
      </div>
    </footer>
  );
}
