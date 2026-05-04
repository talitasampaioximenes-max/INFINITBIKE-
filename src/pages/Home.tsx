import { useState } from "react";
import { ArrowRight, Bike, Shield, Zap, Users, TrendingUp, MapPin } from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <div className="inline-block mb-6 p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
              <Bike className="w-12 h-12 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900 dark:text-white">
              Welcome to <span className="text-blue-600 dark:text-blue-400">INFINITBIKE</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Your ultimate bike experience platform. Ride, explore, and connect with cyclists worldwide.
            </p>
            <button
              onClick={() => setLocation("/bikes")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center mx-auto gap-2 transition-colors shadow-lg hover:shadow-xl"
            >
              Explore Bikes <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Hero Stats */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center">
              <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">1.2K+</p>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Active Riders</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center">
              <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">50K+</p>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Kilometers Ridden</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center">
              <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">200+</p>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Bikes Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-gray-900 dark:text-white">
            Why Choose INFINITBIKE?
          </h2>
          <p className="text-xl text-center text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
            Experience the future of cycling with our cutting-edge platform
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title="Lightning Fast"
              description="Experience blazing-fast performance with modern web technologies optimized for every device."
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title="Secure & Safe"
              description="Your data is protected with industry-standard security measures and encryption."
            />
            <FeatureCard
              icon={<Bike className="w-8 h-8" />}
              title="Bike Focused"
              description="Built specifically for bike enthusiasts, riders, and cycling communities."
            />
            <FeatureCard
              icon={<Users className="w-8 h-8" />}
              title="Community Driven"
              description="Connect with thousands of cyclists, share experiences, and grow together."
            />
            <FeatureCard
              icon={<MapPin className="w-8 h-8" />}
              title="Global Network"
              description="Access bikes and connect with riders across the globe instantly."
            />
            <FeatureCard
              icon={<TrendingUp className="w-8 h-8" />}
              title="Track Progress"
              description="Monitor your riding stats, achievements, and personal records in real-time."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-900 dark:to-indigo-900 py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of riders today and discover new trails, make friends, and achieve your cycling goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setLocation("/bikes")}
              className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
            >
              Explore Now
            </button>
            <button
              onClick={() => setLocation("/dashboard")}
              className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors border-2 border-white"
            >
              View Dashboard
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-gray-900 dark:text-white">
            What Riders Say
          </h2>
          <p className="text-xl text-center text-gray-600 dark:text-gray-400 mb-16">
            Join our community of satisfied cyclists
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "João Silva",
                role: "Mountain Biker",
                comment: "INFINITBIKE has transformed how I track and share my rides!",
              },
              {
                name: "Maria Santos",
                role: "Urban Commuter",
                comment: "Best platform for connecting with fellow cyclists in my city.",
              },
              {
                name: "Pedro Costa",
                role: "Road Cycling Enthusiast",
                comment: "The analytics and community features are simply outstanding!",
              },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                <p className="text-gray-600 dark:text-gray-400 mb-4 italic">
                  "{testimonial.comment}"
                </p>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-gray-50 dark:bg-gray-700 p-8 rounded-lg hover:shadow-lg transition-all hover:scale-105">
      <div className="text-blue-600 dark:text-blue-400 mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  );
}