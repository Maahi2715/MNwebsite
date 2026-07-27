import './WhyChooseUs.css';

const REASONS = [
  {
    title: 'Advanced Machinery',
    desc: 'Our modern CNC, VMC, boring, milling, and drilling machines enable us to manufacture precision components with consistent accuracy and efficiency.',
  },
  {
    title: 'Precision Engineering',
    desc: 'Every component is crafted with meticulous attention to detail, ensuring exceptional precision, durability, and performance.',
  },
  
  {
    title: 'Quality Assurance',
    desc: 'We follow strict quality control measures throughout the manufacturing process to ensure every product meets industry standards.',
  },
  {
    title: 'Timely Delivery',
    desc: 'With efficient production planning and streamlined operations, we are committed to delivering every project on schedule.',
  },
  {
    title: 'Skilled Workforce',
    desc: 'Our experienced professionals combine technical expertise with practical knowledge to provide reliable engineering solutions.',
  },
  {
    title: 'Customer-Centric Approach',
    desc: 'We prioritize customer needs and expectations, tailoring every solution to industry standards and satisfaction.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why">
      <div className="section">
        <h2 className="section-heading">Why choose us?</h2>
        <div className="why__grid">
          {REASONS.map((r) => (
            <div className="why-card" key={r.title}>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
