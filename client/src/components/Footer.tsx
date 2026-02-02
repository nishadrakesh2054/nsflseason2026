import React from "react";
import { Link } from "react-router-dom";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/teams", label: "Teams" },
  { to: "/fixture", label: "Fixtures" },
  { to: "/table", label: "League Table" },
];

const aboutLinks = [
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
  { to: "#", label: "Privacy Policy" },
  { to: "/blogs", label: "News" },
];

const contactInfo = [
  {
    icon: (
      <svg
        className="w-5 h-5 mr-2"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    text: "Dhapakhel, Lalitpur, Nepal",
  },
  {
    icon: (
      <svg
        className="w-5 h-5 mr-2"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
    ),
    text: "+977 9801973975",
  },
  {
    icon: (
      <svg
        className="w-5 h-5 mr-2"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    text: "events@thunderbolts.com.np",
  },
];

const socialIcons = [
  {
    href: "https://www.instagram.com/tdc.nsfl/",
    label: "Instagram",

    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
      </svg>
    ),
  },
  {
    href:"tel:+9779801973975",
    label: "Whatsapp",
    icon: (
      <svg
        className="w-6 h-6"
        fill="currentColor"
        viewBox="0 0 32 32"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M16.001 2.667C8.638 2.667 2.667 8.638 2.667 16c0 2.818.77 5.476 2.101 7.768L2 30l6.386-2.091a13.274 13.274 0 0 0 7.615 2.315C23.363 30.224 29.334 24.253 29.334 16.89c0-7.362-5.97-13.391-13.333-13.391zm0 24.064c-2.382 0-4.582-.687-6.428-1.867l-.457-.288-3.786 1.237 1.249-3.674-.299-.472A10.497 10.497 0 0 1 5.5 16c0-5.796 4.705-10.5 10.5-10.5S26.5 10.204 26.5 16.001c0 5.796-4.705 10.5-10.5 10.5zm5.763-7.878c-.316-.158-1.866-.921-2.155-1.027-.29-.106-.5-.158-.711.158-.211.316-.816 1.027-1.002 1.242-.184.211-.369.237-.685.079-.316-.158-1.334-.492-2.543-1.566-.94-.839-1.576-1.874-1.762-2.19-.184-.316-.02-.487.139-.644.143-.142.316-.369.474-.553.158-.185.21-.316.316-.527.105-.21.053-.395-.027-.553-.08-.158-.711-1.737-.974-2.377-.257-.617-.521-.534-.711-.544-.184-.009-.395-.011-.605-.011-.211 0-.553.079-.842.395-.29.316-1.106 1.082-1.106 2.634 0 1.553 1.132 3.056 1.289 3.27.158.211 2.223 3.392 5.39 4.755.753.324 1.34.518 1.797.662.755.24 1.442.206 1.984.125.605-.09 1.866-.762 2.13-1.497.263-.737.263-1.368.184-1.497-.079-.132-.263-.211-.58-.369z" />
      </svg>
    ),
  },

//   {
//     href: "#",
//     label: "TikTok",
//     icon: (
//       <svg
//         className="w-6 h-6"
//         fill="currentColor"
//         viewBox="0 0 256 256"
//         xmlns="http://www.w3.org/2000/svg"
//       >
//         <path d="M223.94 76.39a71.38 71.38 0 01-37.4-10.79v68.9a69.64 69.64 0 11-69.64-69.64 71.3 71.3 0 015.86.26v33.4a35.83 35.83 0 1015.66 29.73V20h33.39a38 38 0 0037.4 34.89z" />
//       </svg>
//     ),
//   },

//   {
//     href: "#",
//     label: "YouTube",
//     icon: (
//       <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//         <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
//       </svg>
//     ),
//   },
];

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-[#f013ac] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About League */}
          <div>
            <h3 className="text-xl font-bold mb-4">About League</h3>
            <ul className="space-y-2">
              {aboutLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-[#f013ac] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-2">
              {contactInfo.map((item, idx) => (
                <li className="flex items-center" key={idx}>
                  {item.icon}
                  {item.text}
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              {socialIcons.map((icon, idx) => (
                <a
                  key={icon.label}
                  href={icon.href}
                  target="_blank"
                  className="hover:text-[#f013ac] transition-colors"
                  aria-label={icon.label}
                >
                  {icon.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#f013ac] mt-8 pt-8 text-center text-gray-100">
          <p>
            &copy; {new Date().getFullYear()} Nepal School Football League. All
            rights reserved. <br />
            Developed with <span className="text-red-500">❤️</span> by{" "}
            <a
              href="https://1or8.com.np/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-200 font-semibold hover:underline text-lg"
            >
              1or8
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
