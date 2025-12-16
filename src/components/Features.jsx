import { Clock, Lock, RotateCcw, Truck } from 'lucide-react';
import React from 'react';

const features = [
  {
    id: 1,
    icon: Truck,
    text: 'Free Shipping',
    subText: 'On orders over $100',
  },
  {
    id: 2,
    icon: Lock,
    text: 'Secure Payment',
    subText: '100% protected payments',
  },
  {
    id: 3,
    icon: RotateCcw,
    text: 'Easy Returns',
    subText: '30-day return policy',
  },
  {
    id: 4,
    icon: Clock,
    text: '24/7 Support',
    subText: 'Dedicated customer service',
  },
];

const Features = () => {
  return (
    <div className="bg-green-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 lg:gap-x-8">
          {features.map(feature => {
            return (
              <div
                key={feature.id}
                className="flex items-center justify-center text-center sm:text-left"
              >
                <feature.icon
                  className="shrink-0 w-10 h-10 text-gray-600"
                  aria-hidden="true"
                />
                <div className="ml-4">
                  <p className="text-base text-gray-900 font-medium">
                    {feature.text}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {feature.subText}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Features;
