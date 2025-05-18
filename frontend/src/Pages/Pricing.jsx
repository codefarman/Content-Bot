import React, { useState } from 'react';

const plans = [
  {
    name: 'Basic',
    monthlyPrice: 10,
    yearlyPrice: 100,
    description: 'Essential features for personal use',
    features: [
      'Access to basic tutorials',
      'Email support',
      'Single user license',
      'Community access',
      'Regular updates',
    ],
    color: 'blue',
  },
  {
    name: 'Pro',
    monthlyPrice: 25,
    yearlyPrice: 250,
    description: 'Advanced features for professionals',
    features: [
      'Everything in Basic',
      'Priority email support',
      'Multi-user license',
      'Access to beta features',
      'Advanced analytics',
    ],
    color: 'purple',
  },
  {
    name: 'Premium',
    monthlyPrice: 50,
    yearlyPrice: 500,
    description: 'All features for enterprises',
    features: [
      'Everything in Pro',
      '24/7 phone support',
      'Dedicated account manager',
      'Custom integrations',
      'Unlimited users',
    ],
    color: 'green',
  },
];

const ToggleSwitch = ({ isYearly, setIsYearly }) => {
  return (
    <div className="flex items-center justify-center space-x-3 mb-12 select-none">
      <span className="text-white font-semibold text-lg">Monthly</span>
      <label className="relative inline-block w-14 h-8">
        <input
          type="checkbox"
          className="opacity-0 w-0  h-0  peer"
          checked={isYearly}
          onChange={() => setIsYearly(!isYearly)}
          aria-label="Toggle pricing period"
        />
        <span className="absolute cursor-pointer top-0 left-0 right-0 bottom-0 bg-gray-700 rounded-full transition-colors peer-checked:bg-purple-700"></span>
        <span className="absolute left-1 top-1 w-6 h-6 bg-white rounded-full transition-transform peer-checked:translate-x-6"></span>
      </label>
      <span className="text-white font-semibold text-lg">Yearly</span>
    </div>
  );
};

const PricingCard = ({ plan, isYearly, highlighted }) => {
  const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
  const pricePeriod = isYearly ? 'year' : 'month';

  const colorClasses = {
    blue: {
      glow: 'glow-blue',
      border: 'border-blue-600',
      text: 'text-blue-400',
      buttonBg: 'bg-blue-600',
      buttonHoverBg: 'hover:bg-blue-700',
      icon: 'text-blue-400',
      hoverGlow: 'hover-glow-blue',
      btnHoverGlow: 'btn-glow-blue',
    },
    purple: {
      glow: 'glow-purple',
      border: 'border-purple-600',
      text: 'text-purple-400',
      buttonBg: 'bg-purple-600',
      buttonHoverBg: 'hover:bg-purple-700',
      icon: 'text-purple-400',
      hoverGlow: 'hover-glow-purple',
      btnHoverGlow: 'btn-glow-purple',
    },
    green: {
      glow: 'glow-green',
      border: 'border-green-600',
      text: 'text-green-400',
      buttonBg: 'bg-green-600',
      buttonHoverBg: 'hover:bg-green-700',
      icon: 'text-green-400',
      hoverGlow: 'hover-glow-green',
      btnHoverGlow: 'btn-glow-green',
    },
  };

  const c = colorClasses[plan.color];

  return (
    <div
      tabIndex={0}
      className={`flex flex-col rounded-xl shadow-lg p-8 bg-black border ${
        highlighted ? `${c.border} scale-105 z-10` : 'border-gray-800'
      } transform transition-transform duration-300 ease-in-out max-w-sm mx-auto sm:mx-0 focus:outline-none focus:ring-4 focus:ring-${plan.color}-500 ${c.hoverGlow}`}
    >
      <h3 className={`text-3xl font-extrabold mb-2 ${c.text}`}>{plan.name}</h3>
      <p className="text-white text-5xl font-bold mb-2">
        ${price}
        <span className="text-lg font-normal text-gray-400">/{pricePeriod}</span>
      </p>
      <p className="text-gray-300 mb-6">{plan.description}</p>
      <ul className="mb-8 space-y-3 flex-1">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-center space-x-3 text-gray-300">
            <i className={`fas fa-check ${c.icon} flex-shrink-0`}></i>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <button
        className={`w-full py-3 rounded-lg font-semibold text-white ${c.buttonBg} ${c.buttonHoverBg} ${c.btnHoverGlow} transition-shadow duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-${plan.color}-400`}
        aria-label={`Get started with the ${plan.name} plan`}
      >
        Get Started
      </button>
    </div>
  );
};

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <>
      <style>
        {`
          .glow-blue {
            box-shadow: 0 0 3px #3b82f6, 0 0 6px #3b82f6, 0 0 10px #3b82f6;
          }
          .glow-purple {
            box-shadow: 0 0 3px #8b5cf6, 0 0 6px #8b5cf6, 0 0 10px #8b5cf6;
          }
          .glow-green {
            box-shadow: 0 0 3px #22c55e, 0 0 6px #22c55e, 0 0 10px #22c55e;
          }
          .hover-glow-blue:hover {
            box-shadow: 0 0 6px #3b82f6, 0 0 12px #3b82f6, 0 0 18px #3b82f6;
            transform: scale(1.05);
            transition: box-shadow 0.3s ease, transform 0.3s ease;
            z-index: 20;
          }
          .hover-glow-purple:hover {
            box-shadow: 0 0 6px #8b5cf6, 0 0 12px #8b5cf6, 0 0 18px #8b5cf6;
            transform: scale(1.05);
            transition: box-shadow 0.3s ease, transform 0.3s ease;
            z-index: 20;
          }
          .hover-glow-green:hover {
            box-shadow: 0 0 6px #22c55e, 0 0 12px #22c55e, 0 0 18px #22c55e;
            transform: scale(1.05);
            transition: box-shadow 0.3s ease, transform 0.3s ease;
            z-index: 20;
          }
          .btn-glow-blue:hover {
            box-shadow: 0 0 6px #3b82f6, 0 0 12px #3b82f6, 0 0 18px #3b82f6;
            transition: box-shadow 0.3s ease;
          }
          .btn-glow-purple:hover {
            box-shadow: 0 0 6px #8b5cf6, 0 0 12px #8b5cf6, 0 0 18px #8b5cf6;
            transition: box-shadow 0.3s ease;
          }
          .btn-glow-green:hover {
            box-shadow: 0 0 6px #22c55e, 0 0 12px #22c55e, 0 0 18px #22c55e;
            transition: box-shadow 0.3s ease;
          }
          .peer:checked ~ .peer-checked\\:translate-x-6 {
            transform: translateX(1.5rem);
          }
          .peer:checked ~ .peer-checked\\:bg-purple-700 {
            background-color: #8b5cf6;
          }
        `}
      </style>
      <main className="min-h-screen bg-black text-white px-6 py-16 mt-17 flex flex-col items-center font-sans">
        <section className="max-w-4xl w-full text-center mb-16 px-4">
          <h1 className="text-5xl font-extrabold mb-4">Choose Your Plan</h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            Select the perfect plan that fits your needs. Switch between monthly and yearly billing to save more.
          </p>
        </section>

        <ToggleSwitch isYearly={isYearly} setIsYearly={setIsYearly} />

        <section className="flex flex-col sm:flex-row sm:space-x-8 space-y-8 sm:space-y-0 max-w-6xl w-full px-4">
          <PricingCard plan={plans[0]} isYearly={isYearly} highlighted={false} />
          <PricingCard plan={plans[1]} isYearly={isYearly} highlighted={true} />
          <PricingCard plan={plans[2]} isYearly={isYearly} highlighted={false} />
        </section>
      </main>
    </>
  );
};

export default Pricing;