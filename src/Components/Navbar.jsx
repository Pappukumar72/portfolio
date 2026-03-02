// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { Menu, X } from "lucide-react"; // icons (lucide-react)

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleMenu = () => setIsOpen(!isOpen);

//   return (
//     <nav className="w-full bg-gray-900 text-white shadow-md fixed top-0 left-0 z-50">
//       <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
//         {/* Logo */}
//         <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-600 bg-clip-text text-transparent">
//           MyPortfolio
//         </h1>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex gap-6">
//           <Link to="/" className="hover:text-yellow-400">Home</Link>
//           <Link to="/about" className="hover:text-yellow-400">About</Link>
//           <Link to="/services" className="hover:text-yellow-400">Services</Link>
//           <Link to="/contact" className="hover:text-yellow-400">Contact</Link>
//         </div>

//         {/* Mobile Menu Button */}
//         <div className="md:hidden">
//           <button onClick={toggleMenu}>
//             {isOpen ? <X size={28} /> : <Menu size={28} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Dropdown */}
//       {isOpen && (
//         <div className="md:hidden bg-gray-800 px-6 pb-4 flex flex-col gap-4">
//           <Link to="/" onClick={toggleMenu} className="hover:text-yellow-400">Home</Link>
//           <Link to="/about" onClick={toggleMenu} className="hover:text-yellow-400">About</Link>
//           <Link to="/services" onClick={toggleMenu} className="hover:text-yellow-400">Services</Link>
//           <Link to="/contact" onClick={toggleMenu} className="hover:text-yellow-400">Contact</Link>
//         </div>
//       )}
//     </nav>
//   );
// }

// import React, { useState } from "react";
// import { Link } from "react-scroll"; // react-scroll import
// import { FaBars } from "react-icons/fa";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="fixed top-0 left-0 w-full bg-black/80 text-white z-50 shadow-md">
//       <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
//         {/* Logo */}
//         <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-600 bg-clip-text text-transparent">
//           MyPortfolio
//         </h1>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex space-x-8 text-lg">
//           {["home", "about", "services", "contact"].map((section, i) => (
//             <Link
//               key={i}
//               to={section}
//               smooth={true}
//               duration={500}
//               offset={-70}
//               className="cursor-pointer hover:text-yellow-400 transition-colors"
//             >
//               {section.charAt(0).toUpperCase() + section.slice(1)}
//             </Link>
//           ))}
//         </div>

//         {/* Mobile Menu Icon */}
//         <button
//           className="md:hidden text-2xl"
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           <FaBars />
//         </button>
//       </div>

//       {/* Mobile Dropdown Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-black/90 p-6 space-y-4 text-center">
//           {["home", "about", "services", "contact"].map((section, i) => (
//             <Link
//               key={i}
//               to={section}
//               smooth={true}
//               duration={500}
//               offset={-70}
//               onClick={() => setIsOpen(false)}
//               className="block cursor-pointer hover:text-yellow-400 transition-colors"
//             >
//               {section.charAt(0).toUpperCase() + section.slice(1)}
//             </Link>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState } from "react";
import { Link } from "react-scroll";
import { FaBars } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/80 text-white z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
        {/* Logo */}

        <h1 className="text-2xl font-bold">
          <Link
            to="/"
            className="inline-block relative px-1 bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-600 bg-clip-text text-transparent"
          >
            Pappu Kumar
          </Link>
        </h1>

        {/* <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-600 bg-clip-text text-transparent">
          Pappu Kumar
        </h1> */}

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-lg">
          {["home", "about", "services", "contact"].map((section, i) => (
            <Link
              key={i}
              to={section}
              smooth={true}
              duration={50}
              offset={-70}
              className="cursor-pointer hover:text-yellow-400 transition-colors"
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          <FaBars />
        </button>
      </div>

      {/* Mobile Slide-in Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-54 bg-black/80 p-6 text-center transform transition-transform duration-300 z-50
                    ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <button
          className="absolute top-6 right-6 text-2xl"
          onClick={() => setIsOpen(false)}
        >
          ✕
        </button>

        <div className="flex flex-col mt-16 space-y-6 text-lg">
          {["home", "about", "services", "contact"].map((section, i) => (
            <Link
              key={i}
              to={section}
              smooth={true}
              duration={500}
              offset={-70}
              onClick={() => setIsOpen(false)}
              className="cursor-pointer hover:text-yellow-400 transition-colors"
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
