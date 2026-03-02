// import { motion } from "framer-motion";
// import Particles from "react-tsparticles";
// import { loadFull } from "tsparticles";
// import { useCallback } from "react";

// // apne assets ke images yaha import kar lena
// import webImg from "../assets/user.png";
// import mobileImg from "../assets/user.png";
// import uiuxImg from "../assets/user.png";
// import cloudImg from "../assets/user.png";
// import seoImg from "../assets/user.png";
// import dbImg from "../assets/user.png";
// import securityImg from "../assets/user.png";
// import supportImg from "../assets/user.png";

// export default function Services() {
//   const particlesInit = useCallback(async (engine) => {
//     await loadFull(engine);
//   }, []);

//   const services = [
//     {
//       title: "Web Development 🌐",
//       desc: "Modern, scalable, and responsive websites built with React, Node.js, and MongoDB.",
//       img: webImg,
//     },
//     {
//       title: "Mobile Apps 📱",
//       desc: "Cross-platform mobile applications for Android & iOS with smooth UI.",
//       img: mobileImg,
//     },
//     {
//       title: "UI / UX Design 🎨",
//       desc: "User-friendly interfaces with interactive designs to enhance digital experience.",
//       img: uiuxImg,
//     },
//     {
//       title: "Cloud Solutions ☁️",
//       desc: "Deploy and scale applications seamlessly on AWS, Azure, or Google Cloud.",
//       img: cloudImg,
//     },
//     {
//       title: "SEO Optimization 🚀",
//       desc: "Boost your website ranking and increase organic traffic with SEO best practices.",
//       img: seoImg,
//     },
//     {
//       title: "Database Management 🗄️",
//       desc: "Secure and efficient handling of data with MySQL, PostgreSQL, and MongoDB.",
//       img: dbImg,
//     },
//     {
//       title: "Cyber Security 🔐",
//       desc: "Protect your apps and users with modern cybersecurity strategies.",
//       img: securityImg,
//     },
//     {
//       title: "24/7 Support 🤝",
//       desc: "Continuous monitoring and technical support for hassle-free operations.",
//       img: supportImg,
//     },
//   ];

//   return (
//     <div id="services" className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-6 py-16">
      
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
//                    bg-clip-text text-transparent"
//       >
//         🚀 My Services
//       </motion.h1>

//       {/* Services Grid */}
//       <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
//         {services.map((service, index) => (
//           <motion.div
//             key={index}
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: index * 0.2, duration: 0.8 }}
//             className="bg-zinc-800 bg-opacity-60 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform duration-300"
//           >
//             <img
//               src={service.img}
//               alt={service.title}
//               className="w-20 h-20 mx-auto mb-4"
//             />
//             <h3 className="text-2xl font-semibold text-center bg-gradient-to-r from-yellow-400 to-pink-500 bg-clip-text text-transparent">
//               {service.title}
//             </h3>
//             <p className="text-gray-200 text-center mt-3">{service.desc}</p>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// }


import { motion } from "framer-motion";

// apne assets ke images yaha import kar lena
import webImg from "../assets/user.png";
import mobileImg from "../assets/user.png";
import uiuxImg from "../assets/user.png";
import cloudImg from "../assets/user.png";
import seoImg from "../assets/user.png";
import dbImg from "../assets/user.png";
import securityImg from "../assets/user.png";
import supportImg from "../assets/user.png";

export default function Services() {
  const services = [
    { title: "Web Development", desc: "Modern, scalable, and responsive websites built with React.js, Node.js, Express.js and MongoDB.", img: webImg },
    { title: "Website Development", desc: "Cross-platform mobile applications for Android & iOS with smooth UI.", img: mobileImg },
    { title: "UI / UX Design ", desc: "User-friendly interfaces with interactive designs to enhance digital experience.", img: uiuxImg },
    { title: "Cloud Solutions ☁️", desc: "Deploy and scale applications seamlessly on AWS, Azure, or Google Cloud.", img: cloudImg },
    { title: "SEO Optimization 🚀", desc: "Boost your website ranking and increase organic traffic with SEO best practices.", img: seoImg },
    { title: "Database Management 🗄️", desc: "Secure and efficient handling of data with MySQL, PostgreSQL, and MongoDB.", img: dbImg },
    { title: "Cyber Security 🔐", desc: "Protect your apps and users with modern cybersecurity strategies.", img: securityImg },
    { title: "24/7 Support 🤝", desc: "Continuous monitoring and technical support for hassle-free operations.", img: supportImg },
  ];

  return (
    <div id="services" className="min-h-screen px-6 py-16 text-white">
      
      {/* Section Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-extrabold mb-12 text-center bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-400 bg-clip-text text-transparent"
      >
        My Services
      </motion.h1>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.8 }}
            className="bg-zinc-800 bg-opacity-60 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <img
              src={service.img}
              alt={service.title}
              className="w-20 h-20 mx-auto mb-4"
            />
            <h3 className="text-2xl font-semibold text-center bg-gradient-to-r from-yellow-400 to-pink-500 bg-clip-text text-transparent">
              {service.title}
            </h3>
            <p className="text-gray-200 text-center mt-3">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
