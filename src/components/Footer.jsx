import { Link } from 'react-router-dom';
import { FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { useSanityData } from '../hooks/useSanityData';
import { SITE_SETTINGS_QUERY } from '../lib/queries';
import { SITE_SETTINGS_FALLBACK } from '../lib/fallbacks';

const Footer = () => {
  const siteSettings = useSanityData(SITE_SETTINGS_QUERY, SITE_SETTINGS_FALLBACK);
  const brandName = siteSettings?.brandName || SITE_SETTINGS_FALLBACK.brandName;
  const brandSubtext = siteSettings?.brandSubtext || SITE_SETTINGS_FALLBACK.brandSubtext;
  const footerLinks = siteSettings?.footerLinks?.length ? siteSettings.footerLinks : SITE_SETTINGS_FALLBACK.footerLinks;
  const socialLinks = { ...SITE_SETTINGS_FALLBACK.socialLinks, ...(siteSettings?.socialLinks || {}) };

  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8">

        {/* Massive Brand Statement (Reference Style: Antigravity) */}
        <div className="pb-16 flex flex-col items-center justify-center select-none overflow-hidden px-2">
          <h2 className="text-[20vw] sm:text-[18vw] md:text-[16vw] lg:text-[14vw] font-bold text-white font-heading leading-none select-none text-center">
            {brandName}
          </h2>
          <span className="text-xs md:text-sm uppercase tracking-[0.4em] text-neutral-400 font-semibold mt-4 block text-center">
            {brandSubtext}
          </span>
        </div>

        {/* Centered Navigation Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 mb-16 pt-8 border-t border-neutral-800/40">
          {footerLinks.map((link) => (
            <Link key={link.name} to={link.path} onClick={() => window.scrollTo(0, 0)} className="text-sm font-medium text-white/80 hover:text-accent transition-colors">
              {link.name}
            </Link>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-neutral-400">
          {/* Copyright */}
          <p className="order-3 md:order-1">&copy; {new Date().getFullYear()} {brandName} {brandSubtext}</p>
          
          {/* Terms & Privacy */}
          <div className="flex gap-6 order-1 md:order-2">
            <Link to="#" className="hover:text-white transition-colors">Privacy policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>

          {/* Socials */}
          <div className="flex gap-6 order-2 md:order-3 text-lg">
            <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Follow Orniva Design Studio on X (Twitter)" className="text-neutral-400 hover:text-white transition-colors">
              <FaTwitter aria-hidden="true" />
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Connect with Orniva Design Studio on LinkedIn" className="text-neutral-400 hover:text-white transition-colors">
              <FaLinkedin aria-hidden="true" />
            </a>
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Follow Orniva Design Studio on Instagram" className="text-neutral-400 hover:text-white transition-colors">
              <FaInstagram aria-hidden="true" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
