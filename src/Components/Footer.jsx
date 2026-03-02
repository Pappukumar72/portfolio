import React from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-black via-gray-900 to-black text-gray-300 py-8 mt-5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side - Brand */}
        <h2 className="text-xl font-bold bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-600 bg-clip-text text-transparent">
          Pappu Kumar
        </h2>

        {/* Center - Links */}
        <div className="flex gap-6 text-sm">
          {["Home", "About", "Services", "Contact"].map((item, i) => (
            <a
              key={i}
              href={`#${item.toLowerCase()}`}
              className="hover:text-yellow-400 transition-colors cursor-pointer"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right Side - Social Icons */}
        <div className="flex gap-5 text-lg">
          <a href="https://github.com/Pappukumar72/" target="_blank" rel="noreferrer" className="hover:text-yellow-400">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/pappu-kumar-a5148926a" target="_blank" rel="noreferrer" className="hover:text-yellow-400">
            <FaLinkedin />
          </a>
          <a href="https://x.com/Pappukumar55" target="_blank" rel="noreferrer" className="hover:text-yellow-400">
            <FaTwitter />
          </a>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-6 border-t border-gray-700 pt-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 px-6 max-w-7xl mx-auto">
        
        {/* Copyright */}
        <p className="hover:text-yellow-400 transition-colors">© {new Date().getFullYear()} Pappu Kumar. All rights reserved.</p>

        {/* Privacy & Terms */}
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="/privacy-policy" className="hover:text-yellow-400 transition-colors">
            Privacy Policy
          </a>
          <a href="/terms" className="hover:text-yellow-400 transition-colors">
            Terms & Conditions
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
