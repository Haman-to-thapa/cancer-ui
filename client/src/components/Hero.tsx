import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative bg-gradient-to-r from-blue-500 to-purple-600 text-white">
      <div className="container mx-auto px-4 py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center max-w-3xl mx-auto"
        >
          <motion.h2
            className="text-4xl md:text-6xl font-bold mb-6"
            whileHover={{ scale: 1.02 }}
          >
            Together We Are Stronger
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl mb-8 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Join us in raising awareness, providing support, and fostering hope for those affected by cancer.
            Your journey matters, and you don't have to walk it alone.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80"
              alt="Cancer Awareness Banner"
              className="w-full h-64 md:h-96 object-cover rounded-lg shadow-2xl mt-8"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;