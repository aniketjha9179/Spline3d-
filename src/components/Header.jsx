import { Menu, X } from "lucide-react";
import React, { useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="w-full bg-black">
      <div className="container mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex justify-between items-center py-4 relative">
          {/* Logo */}
          <h1 
            data-aos="fade-right"
                data-aos-anchor="#example-anchor"
                data-aos-offset="500"
                data-aos-duration="500"
          className="text-3xl md:text-4xl lg:text-5xl text-white">Acode</h1>

          {/* Desktop Nav */}
          <nav
            data-aos="fade-down"
            data-aos-easing="linear"
            data-aos-duration="1000"
            className="hidden md:flex items-center gap-12"
          >
            <a
              data-aos="fade-down"
              data-aos-easing="linear"
              data-aos-duration="1500"
              className="text-base tracking-wider transition-colors hover:text-gray-300 text-white"
              href="#"
            >
              Company
            </a>
            <a
              className="text-base tracking-wider transition-colors hover:text-gray-300 text-white"
              href="#"
            >
              Resources
            </a>
            <a
              className="text-base tracking-wider transition-colors hover:text-gray-300 text-white"
              href="#"
            >
              Studio
            </a>
            <a
              className="text-base tracking-wider transition-colors hover:text-gray-300 text-white"
              href="#"
            >
              Features
            </a>
          </nav>

          {/* Desktop Button */}
          <button
            data-aos="fade-left"
                data-aos-anchor="#example-anchor"
                data-aos-offset="500"
                data-aos-duration="500"
            className="hidden md:block bg-[#a7a7a7] text-black py-3 px-8 rounded-full 
            transition-all font-medium duration-500 hover:bg-white cursor-pointer z-50"
          >
            SIGN-IN
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-3xl p-2 z-50 text-white"
          >
            {isOpen ? <X /> : <Menu />}
          </button>

          {/* Mobile Nav */}
          {isOpen && (
            <div className="absolute top-16 left-0 right-0 bg-black/40 backdrop-blur-md p-8 flex flex-col items-center gap-6 md:hidden">
              <a
                className="text-base tracking-wider transition-colors hover:text-gray-300 text-white"
                href="#"
              >
                Company
              </a>
              <a
                className="text-base tracking-wider transition-colors hover:text-gray-300 text-white"
                href="#"
              >
                Resources
              </a>
              <a
                className="text-base tracking-wider transition-colors hover:text-gray-300 text-white"
                href="#"
              >
                Studio
              </a>
              <a
                className="text-base tracking-wider transition-colors hover:text-gray-300 text-white"
                href="#"
              >
                Features
              </a>
              <button
              
                className="bg-[#a7a7a7] text-black py-3 px-8 rounded-full transition-all font-medium duration-500 hover:bg-white"
              >
                SIGN-IN
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
