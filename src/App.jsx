// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./Components/Navbar";
// import Home from "./Pages/Home";
// import About from "./Pages/About";
// import Services from "./Pages/Services";
// import Contact from "./Pages/Contact";

// function App() {
//   return (
//     <Router> {/* ✅ Ye zaroor hona chahiye */}
//       <Navbar />
//       <div className="pt-20">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/services" element={<Services />} />
//           <Route path="/contact" element={<Contact />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;
// import React from "react";
// import Home from "./Pages/Home";
// import About from "./Pages/About";
// import Services from "./Pages/Services";
// import Contact from "./Pages/Contact";
// import Navbar from "./Components/Navbar";

// export default function App() {
//   return (
//     <div>
//       <Navbar />
//       <section id="home" className="min-h-screen">
//         <Home />
//       </section>

//       <section id="about" className="min-h-screen">
//         <About />
//       </section>

//       <section id="services" className="min-h-screen">
//         <Services />
//       </section>

//       <section id="contact" className="min-h-screen">
//         <Contact />
//       </section>
//     </div>
//   );
// }


import React from "react";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Contact from "./Pages/Contact";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import { useCallback } from "react";
import Navbar from "./Components/Navbar";
import CursorEffect from "./Components/CursorEffect";
import Footer from "./Components/Footer";
import NotFound from "./Pages/NotFound";

export default function App() {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <div className="relative min-h-screen">
      <CursorEffect />
      <Navbar />
      {/* Fixed Background */}
      <div className="fixed inset-0 z-[-1] bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <Particles
          id="tsparticles"
          init={particlesInit}
          options={{
            background: { color: "transparent" },
            fpsLimit: 120,
            interactivity: {
              events: { onHover: { enable: true, mode: "repulse" }, resize: true },
              modes: { repulse: { distance: 100, duration: 0.4 } },
            },
            particles: {
              color: { value: ["#ff6ec7", "#ffd700", "#00ffff", "#ff4500"] },
              links: {
                color: "#ffffff",
                distance: 120,
                enable: true,
                opacity: 0.3,
                width: 1,
              },
              move: { enable: true, speed: 2, outModes: { default: "bounce" } },
              number: { density: { enable: true, area: 800 }, value: 60 },
              opacity: { value: 0.5 },
              shape: { type: "circle" },
              size: { value: { min: 2, max: 6 } },
            },
            detectRetina: true,
          }}
          className="w-full h-full"
        />
      </div>

      {/* Sections */}
      <section id="home" className="min-h-screen">
        <Home />
      </section>
      <section id="about" className="min-h-screen">
        <About />
      </section>
      <section id="services" className="min-h-screen">
        <Services />
      </section>
      <section id="contact" className="min-h-screen">
        <Contact />
      </section>
      <Footer/>
    </div>
  );
}


