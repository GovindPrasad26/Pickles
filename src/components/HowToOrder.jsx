import React from 'react';

const STEPS = [
  {
    number: '1',
    title: 'Pick your items',
    description: 'Browse pickles, dry fish and powders on this site.',
  },
  {
    number: '2',
    title: 'Tap Order now',
    description: 'It opens our WhatsApp catalogue with sizes and prices.',
  },
  {
    number: '3',
    title: 'Confirm on WhatsApp',
    description: 'Send your list, share your address and we deliver.',
  },
];

export default function HowToOrder() {
  return (
    <section className="how-to-order-section" aria-labelledby="how-to-order-heading">
      <div className="container">
        <div className="how-to-order-card">
          <h2 id="how-to-order-heading" className="how-to-order-title">
            How to order
          </h2>

          <div className="how-to-order-grid">
            {STEPS.map((step) => (
              <div key={step.number} className="how-to-order-step">
                <span className="how-to-order-num">{step.number}</span>
                <h3 className="how-to-order-step-title">{step.title}</h3>
                <p className="how-to-order-step-desc">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
