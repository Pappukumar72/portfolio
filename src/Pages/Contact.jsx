// import { motion } from "framer-motion";
// import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
// import { FaWhatsapp, FaInstagram, FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";
// import { useRef } from "react";
// import emailjs from "@emailjs/browser";

// export default function Contact() {
//   const form = useRef();

//   const sendEmail = (e) => {
//     e.preventDefault();

//     emailjs.sendForm(
//       "your_service_id",    // ✅ EmailJS Service ID
//       "your_template_id",   // ✅ EmailJS Template ID
//       form.current,
//       "your_public_key"     // ✅ EmailJS Public Key
//     ).then(
//       (result) => {
//         alert("✅ Message Sent Successfully!");
//         console.log(result.text);
//       },
//       (error) => {
//         alert("❌ Something went wrong!");
//         console.log(error.text);
//       }
//     );
//   };

//   return (
//     <div id="contact"  className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex flex-col md:flex-row items-center justify-center px-8 py-12 gap-12">

//       {/* Left Section - Contact Info */}
//       <motion.div
//         initial={{ x: -50, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//         transition={{ duration: 1 }}
//         className="w-full md:w-1/2 space-y-6"
//       >
//         <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>

//         <div className="flex items-center gap-4">
//           <FaEnvelope className="text-yellow-400 text-2xl" />
//           <p>yourmail@gmail.com</p>
//         </div>
//         <div className="flex items-center gap-4">
//           <FaPhone className="text-green-400 text-2xl" />
//           <p>+91 9876543210</p>
//         </div>
//         <div className="flex items-center gap-4">
//           <FaMapMarkerAlt className="text-red-400 text-2xl" />
//           <p>Noida, India</p>
//         </div>

//         {/* Social Icons */}
//         <div className="flex gap-6 mt-6 text-2xl">
//           <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer"><FaWhatsapp className="hover:text-green-500" /></a>
//           <a href="https://instagram.com/" target="_blank" rel="noreferrer"><FaInstagram className="hover:text-pink-500" /></a>
//           <a href="https://facebook.com/" target="_blank" rel="noreferrer"><FaFacebook className="hover:text-blue-500" /></a>
//           <a href="https://twitter.com/" target="_blank" rel="noreferrer"><FaTwitter className="hover:text-sky-400" /></a>
//           <a href="https://youtube.com/" target="_blank" rel="noreferrer"><FaYoutube className="hover:text-red-500" /></a>
//         </div>
//       </motion.div>

//       {/* Right Section - Form */}
//       <motion.form
//         ref={form}
//         onSubmit={sendEmail}
//         initial={{ x: 50, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//         transition={{ duration: 1 }}
//         className="w-full md:w-1/2 bg-gray-800 p-8 rounded-2xl shadow-lg space-y-6"
//       >
//         <h2 className="text-3xl font-bold mb-4">Send a Message</h2>

//         <input
//           type="text"
//           name="user_name"
//           placeholder="Your Name"
//           required
//           className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-600 focus:ring-2 focus:ring-yellow-400 outline-none"
//         />

//         <input
//           type="email"
//           name="user_email"
//           placeholder="Your Email"
//           required
//           className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-600 focus:ring-2 focus:ring-yellow-400 outline-none"
//         />

//         <textarea
//           name="message"
//           placeholder="Your Message"
//           rows="5"
//           required
//           className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-600 focus:ring-2 focus:ring-yellow-400 outline-none"
//         ></textarea>

//         <motion.button
//           type="submit"
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           className="w-full bg-gradient-to-r from-yellow-400 to-pink-500 text-black font-bold py-3 rounded-lg shadow-lg"
//         >
//           Send Message
//         </motion.button>
//       </motion.form>
//     </div>
//   );
// }

// import { motion } from "framer-motion";
// import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
// import {FaWhatsapp,FaInstagram,FaFacebook,FaTwitter,FaYoutube,} from "react-icons/fa";
// import { useRef } from "react";
// import emailjs from "@emailjs/browser";

// export default function Contact() {
//   const form = useRef();

//   const sendEmail = (e) => {
//     e.preventDefault();

//     emailjs
//       .sendForm(
//         "your_service_id", // ✅ EmailJS Service ID
//         "template_p50obup", // ✅ EmailJS Template ID
//         form.current,
//         "MF3liptYVEvNldl26" // ✅ EmailJS Public Key
//       )
//       .then(
//         (result) => {
//           alert("✅ Message Sent Successfully!");
//           console.log(result.text);
//         },
//         (error) => {
//           alert("❌ Something went wrong!");
//           console.log(error.text);
//         }
//       );
//   };

//   return (
//     <div id="contact" className="min-h-screen px-35 py-5 text-white flex flex-col md:flex-row items-center justify-center gap-8">
//       {/* Left Section - Contact Info */}
//       <motion.div
//         initial={{ x: -50, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//         transition={{ duration: 1 }}
//         className="w-full md:w-1/2 space-y-6"
//       >
//         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet expedita et doloribus libero quia consequatur ipsum quam iusto tempore magnam explicabo, totam eveniet architecto veritatis.</p>
//         <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>

//         {/* Email */}
//         <div className="flex items-center gap-4">
//           <a
//             href="mailto:pkumarce0809@gmail.com?subject=Hello&body=I%20want%20to%20connect%20with%20you"
//             className="flex items-center gap-4 hover:underline"
//           >
//             <FaEnvelope className="text-yellow-400 text-2xl" />
//             <span>pkumarce0809@gmail.com</span>
//           </a>
//         </div>

//         {/* Phone Number */}
//         <div className="flex items-center gap-4">
//           <a
//             href="tel:+919896555072"
//             className="flex items-center gap-4 hover:underline"
//           >
//             <FaPhone className="text-green-400 text-2xl" />
//             <span>+91 9896555072</span>
//           </a>
//         </div>

//         {/* Location */}
//         <div className="flex items-center gap-4">
//           <a href="https://www.google.com/maps?q=Siwan,+Bihar,+India"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="flex items-center gap-4 hover:underline" >
//             <FaMapMarkerAlt className="text-red-400 text-2xl" />
//             <span>Siwan, Bihar, India</span>
//           </a>
//         </div>

//         {/* Social Icons */}
//         <div className="flex gap-6 mt-6 text-2xl">
//           <a href="https://wa.me/919896555072" target="_blank" rel="noreferrer">
//             <FaWhatsapp className="hover:text-green-500" />
//           </a>
//           <a href="https://www.instagram.com/pappukumar233k" target="_blank" rel="noreferrer">
//             <FaInstagram className="hover:text-pink-500" />
//           </a>
//           <a href="https://www.facebook.com/profile.php?id=100086424675828" target="_blank" rel="noreferrer">
//             <FaFacebook className="hover:text-blue-500" />
//           </a>
//           <a href="https://twitter.com/" target="_blank" rel="noreferrer">
//             <FaTwitter className="hover:text-sky-400" />
//           </a>
//           <a href="https://www.youtube.com/@Alphacoder505" target="_blank" rel="noreferrer">
//             <FaYoutube className="hover:text-red-500" />
//           </a>
//         </div>
//       </motion.div>

//       {/* Right Section - Form */}
//       <motion.form
//         ref={form}
//         onSubmit={sendEmail}
//         initial={{ x: 50, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//         transition={{ duration: 1 }}
//         className="w-full md:w-1/2 bg-zinc-800 bg-opacity-60 p-8 rounded-2xl shadow-lg space-y-6"
//       >
//         <h2 className="text-3xl font-bold mb-4">Send a Message</h2>

//         <input
//           type="text"
//           name="user_name"
//           placeholder="Your Name"
//           required
//           className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-600 focus:ring-2 focus:ring-yellow-400 outline-none"
//         />

//         <input
//           type="email"
//           name="user_email"
//           placeholder="Your Email"
//           required
//           className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-600 focus:ring-2 focus:ring-yellow-400 outline-none"
//         />

//         <textarea
//           name="message"
//           placeholder="Your Message"
//           rows="5"
//           required
//           className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-600 focus:ring-2 focus:ring-yellow-400 outline-none"
//         ></textarea>

//         <motion.button
//           type="submit"
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           className="w-full bg-gradient-to-r from-yellow-400 to-pink-500 text-black font-bold py-3 rounded-lg shadow-lg"
//         >
//           Send Message
//         </motion.button>
//       </motion.form>
//     </div>
//   );
// }
























// import { motion } from "framer-motion";
// import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
// import {
//   FaWhatsapp,
//   FaInstagram,
//   FaFacebook,
//   FaTwitter,
//   FaYoutube,
// } from "react-icons/fa";
// import { useState } from "react";




// export default function Contact() {
//   const [loading, setLoading] = useState(false);

//   const onSubmit = async (event) => {
//     event.preventDefault();
//     setLoading(true);

//     const value = import.meta.env.access_value;
//     console.log(value);
    
//     const formData = new FormData(event.target);
//     formData.append("access_key", "b09ed32e-e23e-458e-92f1-fccd0eb125d0");
//     // "b09ed32e-e23e-458e-92f1-fccd0eb125d0"

//     const object = Object.fromEntries(formData);
//     const json = JSON.stringify(object);

//     const res = await fetch("https://api.web3forms.com/submit", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Accept: "application/json",
//       },
//       body: json,
//     }).then((res) => res.json());

//     setLoading(false);

//     if (res.success) {
//       alert("✅ Message Sent Successfully!");
//       event.target.reset();
//     } else {
//       alert("❌ Something went wrong. Try again!");
//     }
//   };

//   return (
//     <div id="contact">
//       {/* Section Heading */}
//       {/* <motion.h1
//         initial={{ opacity: 0, y: -50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         className="text-5xl mt-10 mb-[-50px] font-extrabold text-center bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-400 bg-clip-text text-transparent"
//       >Contact
//       </motion.h1> */}

//       <motion.h1
//         initial={{ opacity: 0, y: -50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         className="text-5xl font-extrabold mb-12 text-center bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-400 bg-clip-text text-transparent"
//       >
//         Contact
//       </motion.h1>

//       <div className="min-h-screen px-35 text-white mt-[-30px]  flex flex-col md:flex-row items-center justify-center gap-8">
//         {/* Left Section - Contact Info */}
//         <motion.h2
//           initial={{ x: -50, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           transition={{ duration: 1 }}
//           className="w-full md:w-1/2 space-y-6"
//         > <h2 className="text-5xl ml-[-10px] mt-[-10px] mb-5 font-extrabold text-center bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-600 
//                    bg-clip-text text-transparent">Connect With Me</h2>
//           <p>
//             I’m always open to new opportunities, collaborations, or simply a
//             friendly chat. Feel free to reach out via email, social media, or
//             the contact form, and I’ll make sure to get back to you as soon as
//             possible. Let’s create something amazing together!
//           </p>
//           <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>

//           {/* Email */}
//           <div className="flex items-center gap-4">
//             <a
//               href="mailto:pkumarce0809@gmail.com?subject=Hello&body=I%20want%20to%20connect%20with%20you"
//               className="flex items-center gap-4 hover:underline"
//             >
//               <FaEnvelope className="text-yellow-400 text-2xl" />
//               <span>pkumarce0809@gmail.com</span>
//             </a>
//           </div>

//           {/* Phone Number */}
//           <div className="flex items-center gap-4">
//             <a
//               href="tel:+919896555072"
//               className="flex items-center gap-4 hover:underline"
//             >
//               <FaPhone className="text-green-400 text-2xl" />
//               <span>+91 9896555072</span>
//             </a>
//           </div>

//           {/* Location */}
//           <div className="flex items-center gap-4">
//             <a
//               href="https://www.google.com/maps/place/Sahsa,+Bihar+841507/@26.1148038,84.6387565,3a,75y/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgIDcr6OK8QE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FAC9h4nrZLd_4UP6zjppKh45ybU-HlNBVXuzSNCVHNRWiM499b3JACrwYJ-8abxPEW5a3LmFVrgvUmQoD_MYa7OIPyJdHSuxPLt8A13dW5m8KPAuRYG4lVn7knFVr41a4jGyPg8fITVqQew%3Dw152-h86-k-no!7i4128!8i2322!4m7!3m6!1s0x3992c2db48d13a59:0xba3a86239d74fd90!8m2!3d26.1148038!4d84.6387565!10e5!16s%2Fg%2F12jsl5hvc?entry=ttu&g_ep=EgoyMDI1MDgxOS4wIKXMDSoASAFQAw%3D%3D"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center gap-4 hover:underline"
//             >
//               <FaMapMarkerAlt className="text-red-400 text-2xl" />
//               <span>Bihar, India</span>
//             </a>
//           </div>

//           {/* Social Icons */}
//           <div className="flex gap-6 mt-6 text-2xl">
//             <a
//               href="https://wa.me/919896555072"
//               target="_blank"
//               rel="noreferrer"
//             >
//               <FaWhatsapp className="hover:text-green-500" />
//             </a>
//             <a
//               href="https://www.instagram.com/pappukumar233k"
//               target="_blank"
//               rel="noreferrer"
//             >
//               <FaInstagram className="hover:text-pink-500" />
//             </a>
//             <a
//               href="https://www.facebook.com/profile.php?id=100086424675828"
//               target="_blank"
//               rel="noreferrer"
//             >
//               <FaFacebook className="hover:text-blue-500" />
//             </a>
//             <a
//               href="https://x.com/Pappukumar55"
//               target="_blank"
//               rel="noreferrer"
//             >
//               <FaTwitter className="hover:text-sky-400" />
//             </a>
//             <a
//               href="https://www.youtube.com/@Alphacoder505"
//               target="_blank"
//               rel="noreferrer"
//             >
//               <FaYoutube className="hover:text-red-500" />
//             </a>
//           </div>
//         </motion.h2>

//         {/* Right Section - Form */}
//         <motion.form
//           onSubmit={onSubmit}
//           initial={{ x: 50, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           transition={{ duration: 1 }}
//           className="w-full md:w-1/2 bg-zinc-800 bg-opacity-60 p-8 rounded-2xl shadow-lg space-y-6"
//         >
//           <h2 className="text-3xl font-bold mb-4">Send a Message</h2>

//           <input
//             type="text"
//             name="name"
//             placeholder="Your Name"
//             required
//             className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-600 focus:ring-2 focus:ring-yellow-400 outline-none"
//           />

//           <input
//             type="email"
//             name="email"
//             placeholder="Your Email"
//             required
//             className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-600 focus:ring-2 focus:ring-yellow-400 outline-none"
//           />

//           <textarea
//             name="message"
//             placeholder="Your Message"
//             rows="5"
//             required
//             className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-600 focus:ring-2 focus:ring-yellow-400 outline-none"
//           ></textarea>

//           <motion.button
//             type="submit"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="w-full bg-gradient-to-r from-yellow-400 to-pink-500 text-black font-bold py-3 rounded-lg shadow-lg"
//             disabled={loading}
//           >
//             {loading ? "Sending..." : "Send Message"}
//           </motion.button>
//         </motion.form>
//       </div>
//     </div>
//   );
// }




import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.target);
    formData.append("access_key", "b09ed32e-e23e-458e-92f1-fccd0eb125d0");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    setLoading(false);

    if (res.success) {
      alert("✅ Message Sent Successfully!");
      event.target.reset();
    } else {
      alert("❌ Something went wrong. Try again!");
    }
  };

  return (
    <div id="contact" className="overflow-x-hidden py-16">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-12 text-center bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-400 bg-clip-text text-transparent"
      >
        Contact
      </motion.h1>

      {/* Main Container */}
      <div className="min-h-screen px-4 sm:px-8 md:px-16 lg:px-24 text-white flex flex-col md:flex-row items-start md:items-center justify-center gap-12">

        {/* Left Section */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 space-y-6"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-600 bg-clip-text text-transparent">
            Connect With Me
          </h2>

          <p className="text-gray-300 leading-relaxed">
            I’m always open to new opportunities, collaborations, or simply a
            friendly chat. Feel free to reach out via email, social media, or
            the contact form.
          </p>

          <h3 className="text-xl font-semibold">Get In Touch</h3>

          {/* Email */}
          <a
            href="mailto:pkumarce0809@gmail.com"
            className="flex items-center gap-3 hover:text-yellow-400 transition"
          >
            <FaEnvelope className="text-yellow-400 text-xl" />
            <span>pkumarce0809@gmail.com</span>
          </a>

          {/* Phone */}
          <a
            href="tel:+919896555072"
            className="flex items-center gap-3 hover:text-green-400 transition"
          >
            <FaPhone className="text-green-400 text-xl" />
            <span>+91 9896555072</span>
          </a>

          {/* Location */}
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:text-red-400 transition"
          >
            <FaMapMarkerAlt className="text-red-400 text-xl" />
            <span>Bihar, India</span>
          </a>

          {/* Social Icons */}
          <div className="flex gap-6 mt-6 text-2xl">
            <a href="https://wa.me/919896555072" target="_blank" rel="noreferrer">
              <FaWhatsapp className="hover:text-green-500 transition" />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram className="hover:text-pink-500 transition" />
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
              <FaFacebook className="hover:text-blue-500 transition" />
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer">
              <FaTwitter className="hover:text-sky-400 transition" />
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noreferrer">
              <FaYoutube className="hover:text-red-500 transition" />
            </a>
          </div>
        </motion.div>

        {/* Right Section - Form */}
        <motion.form
          onSubmit={onSubmit}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 bg-zinc-800 bg-opacity-60 p-5 sm:p-8 rounded-2xl shadow-lg space-y-6"
        >
          <h2 className="text-2xl sm:text-3xl font-bold">
            Send a Message
          </h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-600 focus:ring-2 focus:ring-yellow-400 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-600 focus:ring-2 focus:ring-yellow-400 outline-none"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
            className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-600 focus:ring-2 focus:ring-yellow-400 outline-none"
          ></textarea>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-gradient-to-r from-yellow-400 to-pink-500 text-black font-bold py-3 rounded-lg shadow-lg"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
          </motion.button>
        </motion.form>
      </div>
    </div>
  );
}