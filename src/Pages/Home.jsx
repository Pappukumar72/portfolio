// import { motion } from "framer-motion";
// import profilePic from "../assets/user.png"; // ✅ apna image yaha rakho

// export default function Home() {
//   return (
//     <div id="home" className="min-h-screen flex flex-col items-center justify-center
//                     bg-gradient-to-br from-gray-900 via-gray-800 to-black
//                     text-white px-6 text-center">

//       {/* Profile Image with Gradient Border */}
//       <motion.div
//         initial={{ opacity: 0, scale: 0.5 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 1 }}
//         className="relative w-40 h-40 md:w-52 md:h-52 rounded-full p-[4px]
//                    bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-600"
//       >
//         <img
//           src={profilePic}
//           alt="Profile"
//           className="w-full h-full rounded-full object-cover"
//         />
//       </motion.div>

//       {/* Domain Name with Gradient Text */}
//       <motion.h1
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.5, duration: 0.8 }}
//         className="mt-6 text-3xl md:text-4xl font-bold
//                    bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-600
//                    bg-clip-text text-transparent"
//       >
//         Software Engineer 💻
//       </motion.h1>

//       {/* Short Paragraph */}
//       <motion.p
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 1, duration: 1 }}
//         className="mt-4 max-w-2xl text-gray-300 text-lg leading-relaxed"
//       >
//         Passionate about building modern web applications with smooth user
//         experiences and scalable architecture. Skilled in React, Node.js,
//         and MongoDB. Always eager to learn and explore new technologies.
//       </motion.p>
//     </div>
//   );
// }

import { motion } from "framer-motion";
import profilePic from "../assets/profile.png"; // ✅ apna image yaha rakho

export default function Home() {
  return (
    <div
      id="home"
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center text-white"
    >
      {/* Profile Image with Gradient Border */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative w-40 h-40 md:w-52 md:h-52 rounded-full p-[4px] 
                   bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-600"
      >
        <img
          src={profilePic}
          alt="Profile"
          className="w-full h-full rounded-full object-cover"
        />
      </motion.div>

      {/* Domain Name with Gradient Text */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mt-6 text-3xl md:text-4xl font-bold 
                   bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-600 
                   bg-clip-text text-transparent"
      >
        Software Engineer
      </motion.h1>

      {/* Short Paragraph */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-4 max-w-2xl text-gray-200 text-lg leading-relaxed"
      >
        Passionate about building modern web applications with smooth user
        experiences and scalable architecture. Skilled in React, Node.js, and
        MongoDB. Always eager to learn and explore new technologies.
      </motion.p>
      <div className="hero-action mt-20">
        <a
          href="/Pappu-Kumar-Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-full border-2 border-white cursor-pointer text-white font-medium transition-all duration-300 hover:border-[#B415FF]"
        >
          My Resume
        </a>
      </div>
    </div>
  );
}
