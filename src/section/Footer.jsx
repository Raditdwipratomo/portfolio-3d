import { mySocials } from "../constants";

const Footer = () => {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-5 pb-24 text-sm text-neutral-400 c-space">
      <div className="mb-4 bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" />
      <div className="flex items-center gap-3">
        <a
          href="mailto:raditdwi478@gmail.com"
          className="hover:text-white transition-colors"
        >
          raditdwi478@gmail.com
        </a>
        <span>|</span>
        <a href="#home" className="hover:text-white transition-colors">
          Back to top ↑
        </a>
      </div>
      <div className="flex gap-4">
        {mySocials.map((social) => {
          const isExternal = social.href.startsWith("http");
          return (
            <a
              href={social.href}
              key={social.name}
              aria-label={social.name}
              title={social.name}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="opacity-80 hover:opacity-100 transition-opacity"
            >
              <img src={social.icon} className="w-5 h-5" alt={social.name} />
            </a>
          );
        })}
      </div>
      <p>© {new Date().getFullYear()} Radit Dwi Pratomo. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
