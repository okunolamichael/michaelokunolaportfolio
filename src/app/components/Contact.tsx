import { 
  FaWhatsapp, 
  FaInstagram, 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaGithub 
} from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

export default function Contact() {
  const socials = [
    {
      name: "WhatsApp",
      url: "https://wa.me/2348168124438",
      icon: <FaWhatsapp className="w-7 h-7" />,
      color: "hover:bg-green-500",
      bg: "bg-green-600"
    },
    {
      name: "Instagram",
      url: "https://instagram.com/okunolamichael_",
      icon: <FaInstagram className="w-7 h-7" />,
      color: "hover:bg-pink-500",
      bg: "bg-gradient-to-tr from-purple-600 via-pink-600 to-yellow-500"
    },
    {
      name: "Facebook",
      url: "https://facebook.com/yourusername",
      icon: <FaFacebookF className="w-7 h-7" />,
      color: "hover:bg-blue-700",
      bg: "bg-blue-600"
    },
    {
      name: "X (Twitter)",
      url: "https://x.com/@okunolamichael_",
      icon: <FaTwitter className="w-7 h-7" />,
      color: "hover:bg-black",
      bg: "bg-gray-900"
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/michael okunola",
      icon: <FaLinkedinIn className="w-7 h-7" />,
      color: "hover:bg-blue-700",
      bg: "bg-blue-600"
    },
    {
      name: "GitHub",
      url: "https://github.com/okunolamichael",
      icon: <FaGithub className="w-7 h-7" />,
      color: "hover:bg-gray-800",
      bg: "bg-gray-700"
    },
    {
      name: "Email",
      url: "michaeloolamide@gmail.com",
      icon: <SiGmail className="w-7 h-7" />,
      color: "hover:bg-red-600",
      bg: "bg-red-500"
    }
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Let’s Connect
        </h2>
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Available for freelance projects, collaborations, or just a chat about React Native & Next.js!
        </p>

        {/* Social Icons Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-6 max-w-3xl mx-auto">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${social.bg} text-white p-5 rounded-2xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 flex items-center justify-center`}
              aria-label={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Optional direct message */}
        <p className="mt-12 text-gray-600">
          Or just say hi →{" "}
          <a href="mailto:your.email@gmail.com" className="text-purple-600 font-semibold hover:underline">
            michaeloolamide@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
}