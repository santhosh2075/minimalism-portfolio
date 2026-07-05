import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiArrowUpRight,
  HiBars3,
  HiXMark,
} from "react-icons/hi2";
import resume from "../assets/resume/B Santhosh.Resume1.pdf";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("projects");
  const [menuOpen, setMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["projects", "journey", "about", "contact"];

      for (const id of sections) {
        const section = document.getElementById(id);

        if (!section) continue;

        const rect = section.getBoundingClientRect();

        if (rect.top <= 120 && rect.bottom >= 120) {
          setActive(id);
          break;
        }
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
  if (menuOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }

  return () => {
    document.body.style.overflow = "auto";
  };
}, [menuOpen]);

useEffect(() => {
  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setMenuOpen(false);
    }
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => window.removeEventListener("keydown", handleKeyDown);
}, []);

  const navItem = (id, label) => (
    <a
      key={id}
      href={`#${id}`}
      className="
        relative
        px-5
        py-2.5
        rounded-full
        text-[15px]
        font-medium
        transition-colors
        duration-300
      "
    >
      {active === id && (
        <motion.div
          layoutId="navbar-pill"
          transition={{
            type: "spring",
            stiffness: 450,
            damping: 35,
          }}
          className="
            absolute
            inset-0
            rounded-full
            bg-[#F2EAF8]
            border
            border-[#E6D9F4]
            shadow-[0_4px_14px_rgba(106,33,83,.08)]
          "
        />
      )}

      <span
        className={`relative z-10 transition-colors duration-300 ${
          active === id
            ? "text-[#6A2153]"
            : "text-[#555] hover:text-[#6A2153]"
        }`}
      >
        {label}
      </span>
    </a>
  );

  return (
    <header
  className="
    fixed
    top-4
    left-0
    w-full
    z-50
    transition-all
    duration-500
  "
>
      <div className="max-w-7xl mx-auto px-6">

        <div
          className={`
            flex items-center justify-between
            rounded-full
            border
            transition-all
            duration-500
            ${
              scrolled
  ? `
      bg-white/88
      backdrop-blur-3xl
      border-[#E6DED5]
      shadow-[0_14px_40px_rgba(0,0,0,.10)]
      py-3
      px-7
      scale-[0.98]
    `
  : `
      bg-white/45
      backdrop-blur-md
      border-[#ECE4DA]
      shadow-[0_5px_20px_rgba(0,0,0,.03)]
      py-5
      px-9
      scale-100
    `
            }
          `}
        >

          {/* Logo */}
<a
  href="#"
  className="
    text-2xl
    font-black
    tracking-tight
    transition-all
    duration-500
    hover:text-[#6A2153]
    hover:tracking-normal
    hover:scale-105
  "
>
  Santhosh<span className="text-[#6A2153]">.</span>
</a>

          {/* Navigation */}

          <nav
  className="
    hidden
    md:flex
    items-center
    gap-2
    rounded-full
    p-1
  "
>
  {navItem("projects", "Work")}
  {navItem("journey", "Journey")}
  {navItem("about", "About")}
  {navItem("contact", "Contact")}
</nav>

<button
  onClick={() => setMenuOpen(true)}
  className="
    md:hidden
    p-2
    rounded-full
    hover:bg-[#F2EAF8]
    transition
  "
>
  <HiBars3 size={28} />
</button>

          {/* Resume */}

          <a
            href={resume}
            target="_blank"
            rel="noopener noreferrer" 
            className="
  hidden
  md:flex
  items-center
  gap-2
  rounded-full
  bg-[#6A2153]
  text-white
  px-6
  py-3
  transition-all
  duration-300
  hover:scale-105
  active:scale-95
  hover:shadow-[0_10px_30px_rgba(106,33,83,.25)]
"
          >
            Resume

            <HiArrowUpRight size={18} />
          </a>

        </div>

           </div>
<AnimatePresence>
  {menuOpen && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="
        fixed
        inset-0
        z-[100]
        bg-[#F5F2ED]/95
        backdrop-blur-2xl
        md:hidden
      "
    >
      <div className="flex h-full flex-col px-8 py-8">

        {/* Header */}

        <div className="flex items-center justify-between">

          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-black"
          >
            Santhosh<span className="text-[#6A2153]">.</span>
          </motion.h2>

          <motion.button
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            onClick={() => setMenuOpen(false)}
            className="
              rounded-full
              p-2
              hover:bg-white
              transition
            "
          >
            <HiXMark size={34} />
          </motion.button>

        </div>

        {/* Navigation */}

        <nav className="mt-24 flex flex-col gap-10">

          {[
            ["projects", "Work"],
            ["journey", "Journey"],
            ["about", "About"],
            ["contact", "Contact"],
          ].map(([id, label], index) => (

            <motion.a
              key={id}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
              initial={{
                opacity: 0,
                x: -30,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 0.15 + index * 0.08,
                duration: 0.45,
              }}
              className={`
                text-4xl
                font-bold
                transition-all
                duration-300
                hover:translate-x-2
                ${
                  active === id
                    ? "text-[#6A2153]"
                    : "text-[#171717] hover:text-[#6A2153]"
                }
              `}
            >
              {label}
            </motion.a>

          ))}

        </nav>

        {/* Bottom Section */}

        <div className="mt-auto border-t border-[#E6DED5] pt-10">

          <motion.a
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.45,
              duration: 0.5,
            }}
            className="
              inline-flex
              items-center
              gap-3
              rounded-full
              bg-[#6A2153]
              px-8
              py-4
              text-white
              font-medium
            "
          >
            Resume

            <HiArrowUpRight size={20} />

          </motion.a>

          <div
            className="
              mt-8
              flex
              justify-center
              gap-8
              text-[#666]
            "
          >
            <a
              href="https://github.com/santhosh2075"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#6A2153] transition-colors"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/santhosh2075/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#6A2153] transition-colors"
            >
              LinkedIn
            </a>

            <a
              href="mailto:santhosh20752005b@gmail.com"
              className="hover:text-[#6A2153] transition-colors"
            >
              Email
            </a>

          </div>

        </div>

      </div>
    </motion.div>
  )}
</AnimatePresence>

    </header>
  );
}

export default Navbar;