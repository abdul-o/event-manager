import React from "react";

const Hero = () => {
  return (
    <section className="wavy-bg relative py-20 md:py-32 bg-[#F0F5FF] overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-primary/10 rounded-full -translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-secondary/10 rounded-full translate-x-1/3 translate-y-1/3"></div>
      <div className="relative z-10 text-center container mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tighter">
          Effortless Ticket Management
        </h1>
        <p className="mt-4 text-lg md:text-xl text-text-light/70 dark:text-text-dark/70 max-w-3xl mx-auto">
          Streamline your support with our intuitive and powerful ticket management system.
        </p>
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <button className="h-12 px-6 bg-[#4A90E2] text-white rounded-full font-bold shadow-lg hover:bg-opacity-90 transition">
            Get Started
          </button>
          <button className="h-12 px-6 border border-gray-300 dark:border-gray-700 rounded-full font-bold hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
