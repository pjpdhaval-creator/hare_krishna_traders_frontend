import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Truck, ShieldCheck, Users, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center bg-black">
        {/* Single Static Background Image */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-black">
          {/* Defaulting back to the high-quality construction placeholder to ensure it works. 
              Once you have your local 'hero-bg.jpg', swap this src link to "/hero-bg.jpg" */}
          <img
            src="/hero-bg.png"
            alt="Hare Krishna Traders Material"
            className="w-full h-full object-cover opacity-70"
          />
          {/* Gradient Overlay for Left Text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10 pointer-events-none"></div>
        </div>

        {/* Left Side Content & Buttons */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white mt-16 md:mt-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-2xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 border border-primary/50 text-primary font-bold tracking-widest uppercase mb-6 backdrop-blur-md text-sm">
              Hare Krishna Traders
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-[1.1]">
              Quality Materials for <span className="text-primary italic">Sturdier</span> Constructions
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-medium">
              Your one-stop destination for wholesale building materials. From premium plywood to heavy-duty scaffolding, we supply it all.
            </p>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5">
              <Link to="/products" className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center space-x-2 transition-all shadow-lg shadow-primary/30">
                <span>Browse Materials</span>
                <ArrowRight size={20} />
              </Link>
              <Link to="/contact" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-xl font-bold border border-white/20 transition-all text-center">
                Request Quote
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Why Choose Hare Krishna Traders?</h2>
            <div className="w-20 h-1.5 bg-primary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border border-gray-100 rounded-2xl bg-gray-50 hover:shadow-xl transition-shadow text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Truck className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4 italic">Fast Home Delivery</h3>
              <p className="text-gray-500 italic">We ensure timely delivery for every order, whether it's one bag of cement or a whole truckload of bricks.</p>
            </div>

            <div className="p-8 border border-gray-100 rounded-2xl bg-gray-50 hover:shadow-xl transition-shadow text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">Top-Notch Quality</h3>
              <p className="text-gray-500">We partner with leading brands like Ambuja, UltraTech, and Ashirvad to give you the best building materials.</p>
            </div>

            <div className="p-8 border border-gray-100 rounded-2xl bg-gray-50 hover:shadow-xl transition-shadow text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">Contractor Support</h3>
              <p className="text-gray-500">Special wholesale rates and priority service for builders, contractors, and bulk buyers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter (Simple) */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <p className="text-4xl font-bold mb-2">5+</p>
              <p className="uppercase tracking-widest text-xs opacity-70">Years Experience</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">500+</p>
              <p className="uppercase tracking-widest text-xs opacity-70">Happy Clients</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">50+</p>
              <p className="uppercase tracking-widest text-xs opacity-70">Bulk Projects</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">100%</p>
              <p className="uppercase tracking-widest text-xs opacity-70">Trusted Quality</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-extrabold mb-8 text-secondary uppercase italic">Ready to Start Your Construction?</h2>
          <p className="text-xl text-gray-600 mb-10">
            Get expert advice and the best prices on all building materials for your dream project.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-12">
            <motion.a
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="tel:9327425016"
              className="group flex items-center justify-center space-x-4 bg-primary text-white px-10 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-2xl shadow-primary/30 hover:bg-primary-dark transition-all w-full sm:w-auto"
            >
              <Phone className="w-5 h-5 animate-pulse" />
              <span>Call: +91 93274 25016</span>
            </motion.a>
            <motion.div whileHover={{ y: -5, scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
              <Link to="/contact" className="flex items-center justify-center space-x-4 bg-secondary text-white px-10 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-2xl shadow-secondary/20 hover:bg-black transition-all w-full sm:w-auto">
                <ArrowRight className="w-5 h-5" />
                <span>Send Inquiry</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
