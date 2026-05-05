import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Phone, Award, Users, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="pt-24 min-h-screen bg-white">
            {/* Wrapper Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

                {/* Two Column Layout */}
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Left Column: Image Area */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2 relative"
                    >
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src="/about.png"
                                alt="Construction Materials"
                                className="w-full h-[500px] object-cover transition-transform duration-700 hover:scale-105"
                                onError={(e) => {
                                    if (e.target.src.includes('photo-1541888946425')) {
                                        e.target.src = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000";
                                    } else {
                                        e.target.src = "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=1000";
                                    }
                                }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                        </div>

                        {/* Experience Card Overlay */}
                        <div className="absolute -bottom-6 -right-6 md:right-10 bg-primary text-white p-6 md:p-8 rounded-2xl shadow-xl border-4 border-white">
                            <div className="flex items-center space-x-4">
                                < Award size={40} className="text-white/80" />
                                <div>
                                    <p className="text-3xl md:text-4xl font-extrabold">15+</p>
                                    <p className="text-xs md:text-sm font-bold uppercase tracking-widest opacity-80">Years of Experience</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Content Area */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2"
                    >
                        <div className="space-y-6">
                            <span className="text-primary font-bold tracking-widest uppercase text-sm block italic">About Herkrushna Traders</span>
                            <h1 className="text-4xl md:text-5xl font-extrabold text-secondary leading-tight italic uppercase tracking-tighter">
                                Trusted Supplier of <br />
                                <span className="text-primary italic">Quality Building</span> Materials
                            </h1>

                            <div className="w-20 h-1.5 bg-primary mb-8"></div>

                            <p className="text-lg text-gray-600 leading-relaxed italic font-medium">
                                At <span className="font-bold text-secondary">Here Krishna Traders (હરેકૃષ્ણ ટ્રેડર્સ)</span>, we pride ourselves on being Lakshmivadi's premier source for professional-grade construction materials. We understand that every structure is only as strong as the materials within it, which is why we source only the most durable <span className="text-primary font-semibold">Eucalyptus, Bamboo, and Timber</span>.
                            </p>

                            <p className="text-gray-500 italic leading-relaxed">
                                Whether you are a bulk contractor or an individual builder, we offer market-leading wholesale rates without compromising on the quality and integrity of our supplies.
                            </p>

                            {/* Bullet Points with Icons */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
                                {[
                                    { text: "High-Quality Materials", icon: <ShieldCheck size={20} /> },
                                    { text: "Wholesale Pricing", icon: <Award size={20} /> },
                                    { text: "Fast & Reliable Delivery", icon: <Users size={20} /> },
                                    { text: "Trusted Local Supplier", icon: <CheckCircle2 size={20} /> }
                                ].map((item, index) => (
                                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl hover:bg-primary/5 transition-colors group">
                                        <div className="text-primary group-hover:scale-110 transition-transform">{item.icon}</div>
                                        <span className="font-bold text-secondary text-sm italic uppercase tracking-tight">{item.text}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Actions */}
                            <div className="flex flex-col sm:flex-row gap-4 pt-10">
                                <a href="tel:9327425016" className="flex items-center justify-center space-x-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-primary/25 active:scale-95">
                                    <Phone size={20} />
                                    <span className="uppercase tracking-widest">Call: 93274 25016</span>
                                </a>
                                <Link to="/contact" className="flex items-center justify-center space-x-2 bg-secondary hover:bg-black text-white px-8 py-4 rounded-xl font-bold transition-all active:scale-95">
                                    <span className="uppercase tracking-widest">Contact Us</span>
                                    <ArrowRight size={20} />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Values Section */}
                <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 italic">
                    <div className="bg-gray-50 p-8 rounded-3xl border-b-4 border-primary hover:-translate-y-2 transition-all duration-300">
                        <h4 className="text-xl font-extrabold text-secondary mb-3 uppercase underline">Our Mission</h4>
                        <p className="text-gray-500 font-medium">To empower construction projects with high-quality, eco-friendly timbers and support materials that stand the test of time.</p>
                    </div>
                    <div className="bg-gray-50 p-8 rounded-3xl border-b-4 border-primary hover:-translate-y-2 transition-all duration-300">
                        <h4 className="text-xl font-extrabold text-secondary mb-3 uppercase underline">Our Vision</h4>
                        <p className="text-gray-500 font-medium">To be the state's most reliable wholesale hub for Eucalyptus, Bamboo, and Premium Ply for every builder in Gujarat.</p>
                    </div>
                    <div className="bg-gray-50 p-8 rounded-3xl border-b-4 border-primary hover:-translate-y-2 transition-all duration-300">
                        <h4 className="text-xl font-extrabold text-secondary mb-3 uppercase underline">Our Promise</h4>
                        <p className="text-gray-500 font-medium">Honest pricing, timely site delivery, and materials that meet the highest industrial safety standards.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
