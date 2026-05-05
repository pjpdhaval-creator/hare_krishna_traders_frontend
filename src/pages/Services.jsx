import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Package, Users, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
    const services = [
        {
            title: "Home Delivery",
            description: "Reliable and fast transportation of bricks, timber, and building materials directly to your construction site.",
            icon: <Truck size={32} />,
            features: ["On-time delivery", "Site-specific drops", "Safe handling"]
        },
        {
            title: "Bulk Supply",
            description: "Specialized wholesale supply chains for large-scale commercial and residential development projects.",
            icon: <Package size={32} />,
            features: ["Wholesale rates", "Unlimited quantities", "Inventory priority"]
        },
        {
            title: "Contractor Support",
            description: "Dedicated account management and technical material guidance for professional builders and contractors.",
            icon: <Users size={32} />,
            features: ["Expert consultation", "Resource planning", "Credit facilities"]
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <div className="pt-24 min-h-screen bg-gradient-to-b from-primary/5 via-white to-white">
            {/* Header Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-primary font-bold tracking-widest uppercase text-sm italic block mb-4">Our Services</span>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-secondary mb-6 italic uppercase tracking-tighter">
                        What We <span className="text-primary">Offer</span>
                    </h1>
                    <p className="text-gray-500 text-lg max-w-2xl mx-auto italic font-medium leading-relaxed">
                        Reliable solutions for construction and material supply. We empower your builds with quality, speed, and trusted expertise.
                    </p>
                    <div className="w-24 h-1.5 bg-primary mx-auto mt-8 rounded-full"></div>
                </motion.div>

                {/* Services Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="relative group bg-white/40 backdrop-blur-md p-10 rounded-[2rem] border border-white shadow-xl shadow-primary/5 hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-500 overflow-hidden"
                        >
                            {/* Animated Background Glow */}
                            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors"></div>

                            {/* Icon Circle */}
                            <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500 transform group-hover:rotate-6 shadow-inner">
                                {service.icon}
                            </div>

                            {/* Content */}
                            <h3 className="text-2xl font-extrabold text-secondary mb-4 italic uppercase tracking-tight underline-offset-8 decoration-primary/30 underline decoration-2">
                                {service.title}
                            </h3>
                            <p className="text-gray-500 mb-8 italic leading-relaxed text-sm font-medium">
                                {service.description}
                            </p>

                            {/* Micro Features */}
                            <ul className="space-y-3 mb-10">
                                {service.features.map((feature, fIndex) => (
                                    <li key={fIndex} className="flex items-center space-x-2 text-xs font-bold text-secondary italic opacity-80">
                                        <CheckCircle2 size={14} className="text-primary" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Learn More Link */}
                            <Link
                                to="/contact"
                                className="inline-flex items-center space-x-2 text-primary font-extrabold text-xs uppercase tracking-widest hover:translate-x-2 transition-transform duration-300"
                            >
                                <span>Learn More</span>
                                <ArrowRight size={16} />
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mt-24"
                >
                    <Link
                        to="/contact"
                        className="bg-secondary text-white px-12 py-5 rounded-2xl font-extrabold uppercase tracking-widest hover:bg-black transition-all shadow-2xl hover:shadow-primary/20 transform active:scale-95 inline-block"
                    >
                        Contact Us for More Details
                    </Link>
                </motion.div>
            </div>

            {/* Subtle Pattern Background Overlay */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[-1]" style={{ backgroundImage: 'radial-gradient(circle, #7c3aed 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>
    );
};

export default Services;
