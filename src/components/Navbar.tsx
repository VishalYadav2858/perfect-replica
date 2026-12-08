import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;

    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    setScrolled(latest > 50);
  });

  const scrollToSection = (sectionId: string) => {
    const executeScroll = () => {
      const element = document.getElementById(sectionId);

      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    };

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(executeScroll, 400);
    } else {
      executeScroll();
    }
  };

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "bg-background/95 md:bg-background/90 md:backdrop-blur-lg shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">

        {/* Logo */}
        <Link
          to="/"
          onClick={(e) => {
            e.preventDefault();
            window.location.href = "/";
          }}
          className="flex items-center cursor-pointer"
          aria-label="DelightX Media Home"
        >
          <img
            src={logo}
            alt="DelightX Logo"
            className="h-10 w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">

          <Link
            to="/videography"
            className="link-underline font-montserrat text-[11px] font-[800] uppercase tracking-[0.15em] text-foreground"
          >
            OUR WORK
          </Link>

          <button
            onClick={() => scrollToSection("services")}
            className="link-underline font-montserrat text-[11px] font-[800] uppercase tracking-[0.15em] text-foreground"
          >
            OUR SERVICES
          </button>

          <button
            onClick={() => scrollToSection("about")}
            className="link-underline font-montserrat text-[11px] font-[800] uppercase tracking-[0.15em] text-foreground"
          >
            ABOUT US
          </button>
        </div>

        {/* CTA */}
        <Link
          to="/contact-us"
          className="hidden lg:flex items-center px-7 py-2.5 rounded-full border border-foreground/50 text-foreground font-montserrat text-[11px] font-[600] tracking-[0.08em] uppercase hover:bg-foreground hover:text-background transition-all duration-400"
        >
          GET IN TOUCH
        </Link>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden font-montserrat text-[11px] font-[800] uppercase tracking-[0.15em] text-foreground"
          aria-label={menuOpen ? "Close Menu" : "Open Menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "CLOSE" : "MENU"}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:hidden fixed inset-0 top-20 bg-background z-40 overflow-hidden"
          >
            <div className="flex flex-col gap-6 p-10">

              {/* Our Work */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 0,
                  duration: 0.5,
                }}
              >
                <Link
                  to="/videography"
                  onClick={() => setMenuOpen(false)}
                  className="font-montserrat text-3xl font-[900] uppercase tracking-tight text-foreground"
                >
                  OUR WORK
                </Link>
              </motion.div>

              {/* Other Menu Items */}
              {[
                {
                  label: "OUR SERVICES",
                  action: () => {
                    setMenuOpen(false);
                    setTimeout(
                      () => scrollToSection("services"),
                      300
                    );
                  },
                },
                {
                  label: "ABOUT US",
                  action: () => {
                    setMenuOpen(false);
                    setTimeout(
                      () => scrollToSection("about"),
                      300
                    );
                  },
                },
              ].map((item, i) => (
                <motion.button
                  key={item.label}
                  onClick={item.action}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: (i + 1) * 0.08,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-montserrat text-3xl font-[900] uppercase tracking-tight text-foreground text-left"
                >
                  {item.label}
                </motion.button>
              ))}

              {/* Get In Touch */}
              <motion.button
                onClick={() => {
                  setMenuOpen(false);
                  setTimeout(
                    () => navigate("/contact-us"),
                    300
                  );
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="inline-flex items-center justify-center w-fit px-8 py-3.5 rounded-full border border-foreground/50 text-foreground font-montserrat text-sm font-[600] uppercase tracking-wider mt-4"
              >
                GET IN TOUCH
              </motion.button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;