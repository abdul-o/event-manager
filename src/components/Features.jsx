import React from "react";

const features = [
  {
    icon: "rocket_launch",
    title: "Quick Setup",
    desc: "Get up and running in minutes with our simple onboarding process.",
  },
  {
    icon: "checklist",
    title: "Intuitive Interface",
    desc: "Manage tickets effortlessly with our clean and user-friendly design.",
  },
  {
    icon: "shield",
    title: "Secure & Reliable",
    desc: "Your data is safe with our robust security and reliable infrastructure.",
  },
];

const Features = () => (
  <section className="py-16 sm:py-24">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl md:text-4xl font-bold">Why Choose Us?</h2>
      <p className="text-lg text-text-light/70 dark:text-text-dark/70 mt-2 max-w-3xl mx-auto">
        Our platform is designed to make your life easier. Here's what sets us apart.
      </p>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <div
            key={i}
            className="flex flex-col gap-4 rounded-xl bg-white dark:bg-gray-800/50 p-6 shadow-lg hover:shadow-xl border border-gray-200/50 dark:border-gray-700/50"
          >
            <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined">{f.icon}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold">{f.title}</h3>
              <p className="text-text-light/80 dark:text-text-dark/80">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
