import { FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { SiX } from "react-icons/si";

export function Footer() {
  const linksArray = [
    {
      label: "Terms",
      href: "#",
    },
    {
      label: "Privacy",
      href: "#",
    },
    {
      label: "Contact",
      href: "#",
    },
  ];
  const socialLinks = [
    {
      href: "#",
      icon: FaLinkedin,
      label: "LinkedIn",
    },
    {
      href: "#",
      icon: SiX,
      label: "Twitter/X",
    },
    {
      href: "#",
      icon: FaYoutube,
      label: "YouTube",
    },
    {
      href: "#",
      icon: FaInstagram,
      label: "Instagram",
    },
  ];
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          {/* Logo/Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-medium bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Innkwise-AI
            </h3>
            <p className="text-slate-400 text-sm mt-1">
              Turn ideas into viral scripts in minutes
            </p>
          </div>

          {/* Links */}

          <div className="flex items-center space-x-8">
            {linksArray?.map((item, index) => {
              return (
                <a
                  key={index}
                  href={item?.href}
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  {item?.label}
                </a>
              );
            })}
          </div>

          {/* Social Icons */}
          <div className="flex items-center space-x-4">
            {socialLinks.map((link, index) => {
              const IconSocial = link.icon;
              return (
                <a
                  key={index}
                  href={link.href}
                  className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors"
                  aria-label={link.label}
                >
                  <IconSocial className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center">
          <p className="text-slate-400 text-sm">
            © 2025 Innkwise-AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
