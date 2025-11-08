import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

export interface User {
  gender: string;
  name: {
    title: string;
    first: string;
    last: string;
  };
  location: {
    street: {
      number: number;
      name: string;
    };
    city: string;
    state: string;
    country: string;
    postcode: number | string;
  };
  email: string;
  picture: {
    large: string;
    medium: string;
    thumbnail: string;
  };
  nat: string;
}

const QuotesSection: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://randomuser.me/api/?results=6');
        setUsers(response.data.results);
        setError(null);
      } catch (err) {
        console.error("Error fetching users:", err);
        setError('Failed to fetch data. Please try again later.');
        // Fallback data
        setUsers([
          {
            gender: "female",
            name: { title: "Ms", first: "Hope", last: "Supporter" },
            location: {
              street: { number: 123, name: "Support Lane" },
              city: "Care City",
              state: "Hope State",
              country: "Supportland",
              postcode: "12345"
            },
            email: "hope@cancersupport.org",
            picture: {
              large: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
              medium: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
              thumbnail: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
            },
            nat: "CA"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
    const interval = setInterval(fetchUsers, 30000);
    return () => clearInterval(interval);
  }, []);

  const inspirationalMessages = [
    "Together we fight, together we win.",
    "Your strength inspires us all.",
    "Hope is the heartbeat of survival.",
    "Every step forward is a victory.",
    "You are not alone in this journey.",
    "Courage doesn't always roar. Sometimes it's the quiet voice at the end of the day saying 'I will try again tomorrow.'"
  ];

  return (
    <section id="quotes" className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Our Support Community
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Meet people from around the world who support cancer awareness and research.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full"
            />
          </div>
        ) : error ? (
          <div className="text-center text-red-500 py-8">
            {error}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <AnimatePresence>
              {users.map((user, index) => (
                <motion.div
                  key={`${user.email}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-pink-500"
                >
                  <div className="flex items-center mb-4">
                    <motion.img
                      src={user.picture.medium}
                      alt={`${user.name.first} ${user.name.last}`}
                      className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-pink-200"
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    />
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {user.name.first} {user.name.last}
                      </h3>
                      <p className="text-sm text-gray-600">{user.location.country}</p>
                    </div>
                  </div>

                  <motion.blockquote
                    className="text-gray-700 mb-4 italic"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  >
                    "{inspirationalMessages[index % inspirationalMessages.length]}"
                  </motion.blockquote>

                  <motion.div
                    className="flex justify-between items-center text-sm text-gray-500"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.4 }}
                  >
                    <span>Supporter</span>
                    <span className="text-pink-600">❤️</span>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-8"
        >
          <p className="text-sm text-gray-500">
            Community members update automatically every 30 seconds
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default QuotesSection;