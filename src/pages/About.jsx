import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Shield, Heart } from 'lucide-react';

const About = () => {
  const values = [
    { icon: Users, title: "Customer Focused", desc: "Our customers are at the heart of everything we do." },
    { icon: Target, title: "Quality Driven", desc: "We only curate the highest quality products for our shop." },
    { icon: Shield, title: "Secure & Reliable", desc: "Your trust and security are our top priorities." },
    { icon: Heart, title: "Community First", desc: "We believe in giving back and supporting our local community." }
  ];

  return (
    <div className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary-600 font-bold tracking-widest uppercase text-sm mb-4 block">Our Story</span>
            <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-900 mb-8 leading-tight">
              Reimagining the <span className="text-primary-600">Shopping</span> Experience
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Founded in 2026, LuminaShop started with a simple mission: to provide high-quality, modern essentials that enhance your everyday life. We believe that shopping should be more than just a transaction—it should be an inspiration.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Today, we serve thousands of customers worldwide, offering a carefully curated collection of electronics, apparel, and home goods that blend style with functionality.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop"
              alt="Our Team"
              className="rounded-3xl shadow-2xl relative z-10"
            />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary-100 rounded-full -z-0 opacity-50 blur-2xl"></div>
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="bg-gray-50 rounded-[40px] p-12 lg:p-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900 mb-6">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">The principles that guide us every day as we build the future of e-commerce.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mb-6">
                  <value.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-500">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
