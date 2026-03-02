// import React, { useEffect, useState } from "react";

// const CursorEffect = () => {
//   const [position, setPosition] = useState({ x: 0, y: 0 });

//   useEffect(() => {
//     const mouseMove = (e) => {
//       setPosition({ x: e.clientX, y: e.clientY });
//     };

//     window.addEventListener("mousemove", mouseMove);
//     return () => window.removeEventListener("mousemove", mouseMove);
//   }, []);

//   return (
//     <div
//       className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-50 mix-blend-difference"
//       style={{
//         transform: `translate(${position.x - 16}px, ${position.y - 16}px)`,
//         background: "linear-gradient(45deg, #ff00ff, #00ffff, #ffff00)",
//         transition: "transform 0.05s linear",
//       }}
//     ></div>
//   );
// };

// export default CursorEffect;



// import React, { useEffect, useState } from "react";

// const CursorEffect = () => {
//   const [position, setPosition] = useState({ x: 0, y: 0 });

//   useEffect(() => {
//     const mouseMove = (e) => {
//       setPosition({ x: e.clientX, y: e.clientY });
//     };

//     window.addEventListener("mousemove", mouseMove);
//     return () => window.removeEventListener("mousemove", mouseMove);
//   }, []);

//   return (
//     <div
//       className="fixed top-0 left-0 w-32 h-32 rounded-full pointer-events-none z-50"
//       style={{
//         transform: `translate(${position.x - 64}px, ${position.y - 64}px)`,
//         background: "radial-gradient(circle, rgba(255,255,255,0.4), rgba(255,0,255,0.2), rgba(0,0,0,0))",
//         filter: "blur(40px)",
//         transition: "transform 0.1s linear",
//         mixBlendMode: "screen",
//       }}
//     ></div>
//   );
// };

// export default CursorEffect;




// import React, { useEffect, useState } from "react";

// const CursorEffect = () => {
//   const [bubbles, setBubbles] = useState([]);

//   useEffect(() => {
//     const handleMouseMove = (e) => {
//       const newBubble = {
//         id: Date.now(),
//         x: e.clientX,
//         y: e.clientY,
//         size: Math.random() * 15 + 5, // 5 - 20px bubbles
//         color: `hsla(${Math.random() * 360}, 100%, 70%, 0.6)`, // random color bubbles
//       };

//       setBubbles((prev) => [...prev, newBubble]);

//       // Remove bubble after 800ms
//       setTimeout(() => {
//         setBubbles((prev) => prev.filter((bubble) => bubble.id !== newBubble.id));
//       }, 800);
//     };

//     window.addEventListener("mousemove", handleMouseMove);
//     return () => window.removeEventListener("mousemove", handleMouseMove);
//   }, []);

//   return (
//     <div className="pointer-events-none fixed top-0 left-0 w-full h-full z-50">
//       {bubbles.map((bubble) => (
//         <div
//           key={bubble.id}
//           className="absolute rounded-full"
//           style={{
//             left: bubble.x,
//             top: bubble.y,
//             width: bubble.size,
//             height: bubble.size,
//             background: bubble.color,
//             filter: "blur(4px)",
//             transform: "translate(-50%, -50%)",
//             animation: "bubbleFade 0.8s linear forwards",
//           }}
//         ></div>
//       ))}

//       {/* Bubble Animation */}
//       <style>
//         {`
//           @keyframes bubbleFade {
//             0% {
//               opacity: 1;
//               transform: translate(-50%, -50%) scale(1);
//             }
//             100% {
//               opacity: 0;
//               transform: translate(-50%, -100%) scale(0.5);
//             }
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// export default CursorEffect;


import React, { useEffect, useState } from "react";

const CursorEffect = () => {
  const [bubbles, setBubbles] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const newBubble = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 20 + 10, // 10 - 30px bubbles
        opacity: Math.random() * 0.4 + 0.2, // 0.2 - 0.6 opacity
      };

      setBubbles((prev) => [...prev, newBubble]);

      // Bubble remove after 1s
      setTimeout(() => {
        setBubbles((prev) => prev.filter((bubble) => bubble.id !== newBubble.id));
      }, 1000);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="pointer-events-none fixed top-0 left-0 w-full h-full z-50">
      {bubbles.map((bubble) => (
        <div
          key={bubble.id}
          className="absolute rounded-full"
          style={{
            left: bubble.x,
            top: bubble.y,
            width: bubble.size,
            height: bubble.size,
            background: `rgba(255,255,255,${bubble.opacity})`,
            filter: "blur(8px)",
            transform: "translate(-50%, -50%)",
            animation: "bubbleSmoke 1s linear forwards",
          }}
        ></div>
      ))}

      {/* Bubble Smoke Animation */}
      <style>
        {`
          @keyframes bubbleSmoke {
            0% {
              opacity: 1;
              transform: translate(-50%, -50%) scale(1);
            }
            100% {
              opacity: 0;
              transform: translate(-50%, -150%) scale(0.3);
            }
          }
        `}
      </style>
    </div>
  );
};

export default CursorEffect;
