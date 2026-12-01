import { useState } from "react";
import { motion } from "motion/react";
import DownloadCV from "../components/DownloadCV";

function Navigation({ onNavigate }) {
  return (
    <ul className="nav-ul">
      <li className="nav-li">
        <a href="#home" className="nav-link" onClick={onNavigate}>
          Home
        </a>
      </li>
      <li className="nav-li">
        <a href="#about" className="nav-link" onClick={onNavigate}>
          About
        </a>
      </li>
      <li className="nav-li">
        <a href="#work" className="nav-link" onClick={onNavigate}>
          Work
        </a>
      </li>
      <li className="nav-li">
        <a href="#experience" className="nav-link" onClick={onNavigate}>
          Experience
        </a>
      </li>
      <li className="nav-li">
        <a href="#contact" className="nav-link" onClick={onNavigate}>
          Contact
        </a>
      </li>
      <li className="nav-li" onClick={onNavigate}>
        <DownloadCV />
      </li>
    </ul>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 z-40 w-full backdrop-blur-lg bg-primary/40">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-2 sm:py-0">
          <a
            href="#home"
            className="text-xl font-bold transition-colors text-neutral-400 hover:text-white"
          >
            Radit
          </a>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className="flex cursor-pointer text-neutral-400 hover:text-white focus:outline-none sm:hidden"
          >
            <img
              src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"}
              className="w-6 h-6"
              alt="toggle menu"
            />
          </button>
          <nav className="hidden sm:flex">
            <Navigation />
          </nav>
        </div>
      </div>
      {isOpen && (
        <motion.div
          className="block overflow-hidden text-center sm:hidden"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ maxHeight: "100vh" }}
          transition={{ duration: 0.35 }}
        >
          <nav className="pb-5">
            <Navigation onNavigate={() => setIsOpen(false)} />
          </nav>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
