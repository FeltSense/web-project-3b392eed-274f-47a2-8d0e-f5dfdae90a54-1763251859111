'use client';

import { Check, Shield, Clock, Award } from 'lucide-react';

const features = [
  'Access to premium product catalog',
  'Priority customer support',
  'Free shipping on all orders',
  'Exclusive member discounts',
  'Early access to new products',
  'Flexible return policy',
];

const trustBadges = [
  { icon: Shield, text: 'Secure Payment' },
  { icon: Clock, text: '30-Day Guarantee' },
  { icon: Award, text: 'Premium Quality' },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Start your premium retail experience today with our exclusive membership.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-12 md:p-16">
              <div className="text-center mb-12">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Premium Membership
                </h3>
                <div className="flex items-center justify-center mb-6">
                  <span className="text-6xl md:text-7xl font-bold text-white">$29</span>
                  <span className="text-2xl text-blue-200 ml-3">/month</span>
                </div>
                <p className="text-xl text-blue-100">
                  Everything you need for a premium retail experience
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
                <ul className="space-y-4">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <div className="bg-white rounded-full p-1 mr-4 mt-1">
                        <Check className="text-blue-600" size={16} />
                      </div>
                      <span className="text-white text-lg">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-center mb-8">
                <a
                  href="https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-white text-blue-600 px-12 py-5 rounded-xl font-bold text-xl hover:bg-blue-50 transition-all duration-300 hover:shadow-2xl hover:scale-105"
                >
                  Get Started Now
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/20">
                {trustBadges.map((badge, index) => {
                  const Icon = badge.icon;
                  return (
                    <div key={index} className="flex items-center justify-center space-x-3">
                      <Icon className="text-white" size={24} />
                      <span className="text-white font-medium">{badge.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}