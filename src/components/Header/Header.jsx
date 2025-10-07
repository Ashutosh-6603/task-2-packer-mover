import { useState, useEffect } from "react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaBars,
  FaTimes,
  FaLock,
  FaPhoneAlt,
} from "react-icons/fa";
import Button from "../common/Button";
import truckLogo from "../../assets/header-truck-logo.png";
import topHeaderLogo from "../../assets/top-header-logo.png";

export default function Header() {
  const [_, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "HOME", href: "#home" },
    {
      name: "SERVICES",
      href: "#services",
      dropdown: [
        "Residential Moves",
        "Corporate Relocation",
        "International Moves",
        "Military Moving",
      ],
    },
    { name: "BLOGS", href: "#blogs" },
    { name: "PROJECT", href: "#project" },
    { name: "TEAM", href: "#team" },
    { name: "PAGES", href: "#pages" },
  ];

  return (
    <header className="w-full z-50">
      <div className="bg-[#262626] flex items-center justify-between px-4 h-[62px] border-b border-black">
        <img
          src={topHeaderLogo}
          alt="topHeaderLogo"
          className="w-32 sm:w-[152px] h-4 sm:h-[18px]"
        />

        <button className="bg-[#7aa93c] text-white px-3 py-1 sm:px-4 sm:py-2 rounded text-sm sm:text-base">
          Buy Now
        </button>
      </div>

      <div className="bg-[#272b3d] text-white py-3 sm:py-4 text-xs sm:text-sm px-2">
        <div className="container-size mx-auto px-2 sm:px-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <div className="flex items-center gap-1 sm:gap-2">
                <FaPhoneAlt className="text-xs text-[#ffb118]" />
                <span className="text-xs sm:text-sm">Contact Us</span>
              </div>
              <span className="h-4 border border-[#6b6d7a] mx-2 sm:mx-4 hidden sm:block"></span>
              <div className="flex items-center gap-1 sm:gap-2">
                <FaLock className="text-xs text-[#ffb118]" />
                <span className="text-xs sm:text-sm">Terms And Conditions</span>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <div className="flex items-center gap-1 sm:gap-2">
                <FaMapMarkerAlt className="text-xs text-[#ffb118]" />
                <span className="text-xs sm:text-sm hidden xs:inline">
                  Salford road, east London, UK
                </span>
              </div>
              <span className="h-4 border border-[#6b6d7a] mx-2 sm:mx-4 hidden sm:block"></span>
              <div className="flex items-center gap-1 sm:gap-2 transition-colors">
                <FaPhoneAlt className="text-xs text-[#ffb118]" />
                <span className="text-xs sm:text-sm">
                  +123 45 678 - 00 987 654 32
                </span>
              </div>
              <span className="h-4 border border-[#6b6d7a] mx-2 sm:mx-4 hidden sm:block"></span>
              <a
                href="mailto:info@example.com"
                className="flex items-center gap-1 sm:gap-2 transition-colors"
              >
                <FaEnvelope className="text-xs text-[#ffb118]" />
                <span className="text-xs sm:text-sm hidden xs:inline">
                  info@example.com
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <nav className={`transition-all duration-300 container-size`}>
        <div className="container mx-auto px-2 sm:px-4">
          <div className="flex justify-between items-center py-3 sm:py-4">
            <div className="flex items-center">
              <img
                src={truckLogo}
                alt="Movers & Packers Logo"
                className="w-40 sm:w-[210px]"
              />
            </div>

            <div className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map((link, index) => (
                <div key={index} className="relative group font-semibold">
                  <a
                    href={link.href}
                    className="text-secondary hover:border-b-2 hover:border-[#ffb118] transition-colors flex items-center gap-1 text-sm xl:text-base"
                  >
                    {link.name}
                  </a>
                </div>
              ))}
            </div>

            <div className="hidden lg:block">
              <Button
                size="md"
                onClick={() =>
                  document
                    .getElementById("quote")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="bg-[#ffb118] text-white px-3 sm:px-4 py-1 sm:py-2 rounded-none text-sm sm:text-base"
              >
                Get A Quote
              </Button>
            </div>

            <button
              className="lg:hidden text-secondary text-2xl"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          {isMobileMenuOpen && (
            <div className="lg:hidden py-4 border-t animate-fadeIn">
              {navLinks.map((link, index) => (
                <div key={index}>
                  <a
                    href={link.href}
                    className="block py-3 text-secondary hover:text-primary transition-colors font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                  {link.dropdown && (
                    <div className="pl-4">
                      {link.dropdown.map((item, idx) => (
                        <a
                          key={idx}
                          href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                          className="block py-2 text-sm text-gray-600 hover:text-primary transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {item}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="mt-4">
                <Button
                  size="md"
                  className="w-full"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    document
                      .getElementById("quote")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Get A Quote
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>
      <hr className="border-b-[6px] border-[#ffb118]" />
    </header>
  );
}
