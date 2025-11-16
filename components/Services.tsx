'use client';

import { Package, Truck, Shield, Headphones } from 'lucide-react';

const services = [
  {
    icon: Package,
    title: 'Premium Products',
    description: 'Curated selection of high-quality products from trusted brands. Every item is carefully selected to meet our exacting standards.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Same-day and next-day delivery options available. Track your order in real-time and receive updates every step of the way.',
  },
  {
    icon: Shield,
    title: 'Secure Shopping',
    description: 'Advanced security measures protect your personal information and transactions. Shop with confidence knowing your data is safe.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Dedicated customer service team available around the clock. Get help whenever you need it via phone, chat, or email.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Why Choose Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're committed to providing exceptional service and products that exceed your expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-blue-500 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
              >
                <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                  <Icon className="text-blue-600 group-hover:text-white transition-colors duration-300" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}