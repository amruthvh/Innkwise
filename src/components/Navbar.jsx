import React, { useState } from "react";
import { Button } from "./UI/Button";
import { Menu, X } from "lucide-react"; // For hamburger & close icons

const Navbar = ({
  onJoinClick,
  scrollToFeatures,
  scrollToHowItWorks,
  scrollToContact,
  scrollToFounderNotes,
}) => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);
  const handleNavClick = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false); // Close mobile menu after click
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-4 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold rounded-full flex items-center justify-center">
            I
          </div>
          <span className="font-semibold text-lg">Innkwise AI</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-sm text-gray-700">
          <li>
            <a onClick={scrollToHowItWorks} className="cursor-pointer">
              How it works
            </a>
          </li>
          <li>
            <a onClick={scrollToFeatures} className="cursor-pointer">
              Features
            </a>
          </li>
          <li>
            <a onClick={scrollToFounderNotes} className="cursor-pointer">
              Founder’s note
            </a>
          </li>
          <li>
            <a onClick={scrollToContact} className="cursor-pointer">
              Contact
            </a>
          </li>
        </ul>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <Button
            onClick={onJoinClick}
            className="font-normal px-4 py-2 rounded-md text-sm bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
          >
            Join Waitlist
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={toggleMobileMenu} className="text-gray-700">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <ul className="flex flex-col gap-4 p-4 text-sm text-gray-700">
            <li>
              <a
                onClick={() => {
                  scrollToHowItWorks();
                  setMobileMenuOpen(false);
                }}
                className="cursor-pointer"
              >
                How it works
              </a>
            </li>
            <li>
              <a
                onClick={() => {
                  scrollToFeatures();
                  setMobileMenuOpen(false);
                }}
                className="cursor-pointer"
              >
                Features
              </a>
            </li>
            <li>
              <a
                onClick={() => {
                  scrollToFounderNotes();
                  setMobileMenuOpen(false);
                }}
                className="cursor-pointer"
              >
                Founder’s note
              </a>
            </li>
            <li>
              <a
                onClick={() => {
                  scrollToContact();
                  setMobileMenuOpen(false);
                }}
                className="cursor-pointer"
              >
                Contact
              </a>
            </li>
            <li>
              <Button
                onClick={() => {
                  onJoinClick();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-black bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                Join Waitlist
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
