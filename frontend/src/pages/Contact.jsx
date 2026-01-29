// export default function Contact() {
//   return (
//     <section className="p-10">
//       <h2 className="text-2xl font-bold mb-4">Contact Me</h2>
//       <form className="max-w-md space-y-4">
//         <input className="w-full border p-2" placeholder="Name" />
//         <input className="w-full border p-2" placeholder="Email" />
//         <textarea className="w-full border p-2" placeholder="Message" />
//         <button className="bg-black text-white px-4 py-2">
//           Send
//         </button>
//       </form>
//     </section>
//   );
// }
import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
  FaKaggle,
  FaTwitter,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section className="px-6 py-16 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-3">Contact Me</h2>
        <p className="text-gray-600">
          Feel free to connect with me on professional and social platforms.
        </p>
      </div>

      {/* Contact Cards */}
      <div className="grid sm:grid-cols-2 gap-6">

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/your-linkedin-username"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-4 border p-5 rounded-lg hover:shadow-lg transition"
        >
          <FaLinkedin className="text-blue-600 text-3xl" />
          <span className="font-medium">LinkedIn Profile</span>
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/jaiswalAnu"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-4 border p-5 rounded-lg hover:shadow-lg transition"
        >
          <FaGithub className="text-black text-3xl" />
          <span className="font-medium">GitHub Profile</span>
        </a>

        {/* Email */}
        <a
          href="mailto:anuragjaiswal50877@gmail.com"
          className="flex items-center gap-4 border p-5 rounded-lg hover:shadow-lg transition"
        >
          <FaEnvelope className="text-red-500 text-3xl" />
          <span className="font-medium">anuragjaiswal50877@gmail.com</span>
        </a>

        {/* Phone */}
        <a
          href="tel:+916307226984"
          className="flex items-center gap-4 border p-5 rounded-lg hover:shadow-lg transition"
        >
          <FaPhoneAlt className="text-green-600 text-3xl" />
          <span className="font-medium">+91 63072 26984</span>
        </a>

        {/* WhatsApp */}
        <a
          href="https://wa.me/916307226984"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-4 border p-5 rounded-lg hover:shadow-lg transition"
        >
          <FaWhatsapp className="text-green-500 text-3xl" />
          <span className="font-medium">WhatsApp Chat</span>
        </a>

        {/* Kaggle */}
        <a
          href="https://www.kaggle.com/your-kaggle-username"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-4 border p-5 rounded-lg hover:shadow-lg transition"
        >
          <FaKaggle className="text-blue-400 text-3xl" />
          <span className="font-medium">Kaggle Profile</span>
        </a>

        {/* Twitter / X */}
        <a
          href="https://twitter.com/your-twitter-username"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-4 border p-5 rounded-lg hover:shadow-lg transition"
        >
          <FaTwitter className="text-sky-500 text-3xl" />
          <span className="font-medium">Twitter (X)</span>
        </a>

      </div>
    </section>
  );
}
