import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';
import QuotesSection from '../components/QuotesSection';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <ContactForm />
      <QuotesSection />
      <Footer />
    </div>
  );
};

export default Home;