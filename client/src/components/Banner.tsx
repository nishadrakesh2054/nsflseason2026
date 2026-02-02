import React from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { FaPlay, FaTicketAlt, FaUserPlus } from "react-icons/fa";

const Banner = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-[60vh] md:h-[90vh] overflow-hidden">
      {/* Image Background */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: "url('/bgbanner.png')" }}
        //   data-bg="/bgbanner.png"
      >
        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/30 to-black/0" />
      </div>

      {/* Main Content */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center h-full px-4 text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-2xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-lg "
          >
            <span className="drop-shadow-md">One League. </span> One Dream.
            <br />
            One Champion.{" "}
            <span className="bg-gradient-to-r from-[#e90599] to-pink-600 bg-clip-text text-transparent">
            Are You In ?
            </span>{" "}
   
          </motion.h1>

          {/* <div className="flex justify-center mt-6 ">
            <a
              href="https://loko.events/Loko/Events/EventDetails?eref=b7d2c1bb-6d8b-4011-af36-0b6452fcf769"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="flex items-center gap-2 bg-gradient-to-r text-sm from-[#000000] to-[#f013ac] text-white font-semibold px-4 py-2 rounded-full hover:from-[#f013ac] hover:to-[#000000] transition-all duration-300 shadow-md">
                <FaTicketAlt className="text-white text-xs uppercase" />
                Buy Tickets
              </button>
            </a>
          </div> */}

<div className="flex justify-center mt-6">
            <Link to="/register">
              <button className="flex items-center gap-2 bg-gradient-to-r text-sm from-[#000000] to-[#f013ac] text-white font-semibold px-4 py-2 rounded-full hover:from-[#f013ac] hover:to-[#000000] transition-all duration-300 shadow-md">
                <FaUserPlus className="text-white text-xs" />
             Register Your Team
              </button>
            </Link>
          </div>

          {/* Button only for mobile */}
          <div className="flex justify-center mt-6 md:hidden">
            <Link to="/live-match">
              <button className="flex items-center gap-2 bg-gradient-to-r text-sm from-[#000000] to-[#f013ac] text-white font-semibold px-4 py-2 rounded-full hover:from-[#f013ac] hover:to-[#000000] transition-all duration-300 shadow-md">
                <FaPlay className="text-white text-xs" />
                Watch Live
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Banner;
