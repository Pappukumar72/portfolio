// import { motion } from "framer-motion";
// import Particles from "react-tsparticles";
// import { loadFull } from "tsparticles";
// import { useCallback } from "react";
// import profilePic from "../assets/user.png"; // apna image yaha lagana

// export default function About() {
//   const particlesInit = useCallback(async (engine) => {
//     await loadFull(engine);
//   }, []);

//   return (
//     <div id="about" className="relative min-h-screen flex flex-col items-center justify-center px-6 text-white overflow-hidden">
      
//       Gradient Background
//       <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black -z-20"></div>

//       {/* Background Particles */}
//       <Particles
//         id="tsparticles"
//         init={particlesInit}
//         options={{
//           background: { color: "transparent" },
//           fpsLimit: 120,
//           interactivity: {
//             events: { onHover: { enable: true, mode: "repulse" }, resize: true },
//             modes: { repulse: { distance: 100, duration: 0.4 } },
//           },
//           particles: {
//             color: { value: ["#ff6ec7", "#ffd700", "#00ffff", "#ff4500"] },
//             links: {
//               color: "#ffffff",
//               distance: 120,
//               enable: true,
//               opacity: 0.3,
//               width: 1,
//             },
//             move: { enable: true, speed: 2, outModes: { default: "bounce" } },
//             number: { density: { enable: true, area: 800 }, value: 60 },
//             opacity: { value: 0.5 },
//             shape: { type: "circle" },
//             size: { value: { min: 2, max: 6 } },
//           },
//           detectRetina: true,
//         }}
//         className="absolute top-0 left-0 w-full h-full -z-10"
//       />

//       {/* Section Heading */}
//       <motion.h1
//         initial={{ opacity: 0, y: -50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         className="text-5xl font-extrabold mb-12 text-center 
//                    bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-400 
//                    bg-clip-text text-transparent drop-shadow-lg"
//       >
//         👨‍💻 John Doe
//       </motion.h1>

//       {/* Main Content */}
//       <div className="max-w-6xl grid md:grid-cols-2 gap-12 items-center">
        
//         {/* Left - Profile Image */}
//         <motion.div
//           initial={{ opacity: 0, x: -100 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 1 }}
//           className="relative w-72 h-72 mx-auto"
//         >
//           {/* Gradient Border Wrapper */}
//           <div className="absolute inset-0 rounded-2xl p-[3px] 
//                           bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-600">
//             <img
//               src={profilePic}
//               alt="Profile"
//               className="w-full h-full object-cover rounded-2xl"
//             />
//           </div>
//         </motion.div>

//         {/* Right - Text */}
//         <motion.div
//           initial={{ opacity: 0, x: 100 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 1 }}
//           className="text-center md:text-left"
//         >
//           <h2 className="text-3xl font-bold mb-4 
//                          bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 
//                          bg-clip-text text-transparent">
//             About Me
//           </h2>
//           <p className="text-lg leading-relaxed text-gray-300">
//             I am a passionate <span className="font-semibold text-yellow-400">Software Engineer</span> 
//             with expertise in building scalable web applications. I love solving 
//             real-world problems using modern technologies like React, Node.js, and MongoDB.
//           </p>
//           <p className="mt-4 text-lg text-gray-400">
//             My goal is to create smooth, user-friendly, and interactive digital 
//             experiences that look amazing on any device.
//           </p>
//         </motion.div>
//       </div>
//     </div>
//   );
// }



// import { motion } from "framer-motion";
// import profilePic from "../assets/user.png";

// export default function About() {
//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center px-6 text-white">
      
//       <motion.h1
//         initial={{ opacity: 0, y: -50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         className="text-5xl font-extrabold mb-12 text-center bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-400 bg-clip-text text-transparent"
//       >
//         👨‍💻 John Doe
//       </motion.h1>

//       <div className="max-w-6xl grid md:grid-cols-2 gap-12 items-center">
//         {/* Left Image */}
//         <motion.div
//           initial={{ opacity: 0, x: -100 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 1 }}
//           className="relative w-72 h-72 mx-auto"
//         >
//           <div className="absolute inset-0 rounded-2xl p-[3px] bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-600">
//             <img
//               src={profilePic}
//               alt="Profile"
//               className="w-full h-full object-cover rounded-2xl"
//             />
//           </div>
//         </motion.div>

//         {/* Right Text */}
//         <motion.div
//           initial={{ opacity: 0, x: 100 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 1 }}
//           className="text-center md:text-left"
//         >
//           <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
//             About Me
//           </h2>
//           <p className="text-lg leading-relaxed text-gray-200">
//             I am a passionate <span className="font-semibold text-yellow-400">Software Engineer</span> 
//             with expertise in building scalable web applications. I love solving 
//             real-world problems using modern technologies like React, Node.js, and MongoDB.
//           </p>
//           <p className="mt-4 text-lg text-gray-300">
//             My goal is to create smooth, user-friendly, and interactive digital 
//             experiences that look amazing on any device.
//           </p>
//         </motion.div>
//       </div>
//     </div>
//   );
// }



import { motion } from "framer-motion";
import profilePic from "../assets/profile.png";

export default function About() {
  return (
    <div id="about" className="min-h-screen flex flex-col items-center justify-center px-6 text-white">
      
      {/* Section Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-extrabold mb-12 text-center bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-400 bg-clip-text text-transparent"
      >
        Pappu Kumar
      </motion.h1>

      <div className="max-w-6xl grid md:grid-cols-2 gap-12 items-center">
        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative w-72 h-72 mx-auto"
        >
          {/* Gradient Border Wrapper */}
          <div className="absolute inset-0 rounded-[150px] p-[3px] bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-600">
            <img
              src={profilePic}
              alt="Profile"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </motion.div>

        {/* Right Text */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-center md:text-left"
        >
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-lg leading-relaxed text-gray-200">
            I am a passionate <span className="font-semibold text-yellow-400">Software Engineer </span> 
            with expertise in building scalable web applications. I love solving 
            real-world problems using modern technologies like React, Node.js, and MongoDB.
          </p>
          <p className="mt-4 text-lg text-gray-300">
            My goal is to create smooth, user-friendly, and interactive digital 
            experiences that look amazing on any device.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
