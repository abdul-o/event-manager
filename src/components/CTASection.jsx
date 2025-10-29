import React from "react";

const CTASection = () => (
  <section className="py-16 sm:py-24 bg-gray-50 dark:bg-gray-900/50">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-blue-500 rounded-xl shadow-2xl p-8 md:p-12 text-center relative overflow-hidden text-white">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to transform your support?
        </h2>
        <p className="mt-3 text-lg text-white/80 max-w-2xl mx-auto">
          Join thousands of teams who trust our ticket app to deliver exceptional service.
        </p>
        <div className="mt-8 flex justify-center">
          <button className="h-12 px-6 bg-[#F5A623] rounded-full font-bold text-white shadow-lg hover:bg-opacity-90 transition">
            Start Your Free Trial
          </button>
        </div>
      </div>
    </div>
  </section>
);

export default CTASection;
