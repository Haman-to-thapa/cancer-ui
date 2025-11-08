import React from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-blue-600 text-white shadow-lg"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <motion.h1
            className="text-2xl md:text-3xl font-bold"
            whileHover={{ scale: 1.05 }}
          >
            💗 Cancer Awareness & Support
          </motion.h1>
          <nav className="hidden md:block">
            <ul className="flex space-x-6">
              <li>
                <a
                  href="#home"
                  className="hover:text-blue-200 transition-colors duration-300"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-blue-200 transition-colors duration-300"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#quotes"
                  className="hover:text-blue-200 transition-colors duration-300"
                >
                  Inspiration
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:hidden">
            <button className="text-white hover:text-blue-200 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden mt-4"
        >
          <ul className="flex flex-col space-y-3">
            <li>
              <a
                href="#home"
                className="block py-2 hover:text-blue-200 transition-colors duration-300 border-b border-blue-500"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="block py-2 hover:text-blue-200 transition-colors duration-300 border-b border-blue-500"
              >
                Contact
              </a>
            </li>
            <li>
              <a
                href="#quotes"
                className="block py-2 hover:text-blue-200 transition-colors duration-300 border-b border-blue-500"
              >
                Inspiration
              </a>
            </li>
          </ul>
        </motion.nav>
      </div>
    </motion.header>
  );
};

export default Header;