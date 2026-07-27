import './ServiceCards.css';

const SERVICES = [
  {
    title: 'Heavy Sheet Metal Fabrication',
    color: 'navy',
    desc: 'Structural and heavy-duty fabrication for machinery, equipment, and industrial projects.',
  },
  {
    title: 'Turning Job Work',
    color: 'navy',
    desc: 'Accurate turning operations for shafts, bushings, and precision-engineered components.',
  },
  {
    title: 'CNC Machining',
    color: 'navy',
    desc: 'High-precision machining for complex industrial components with consistent quality and accuracy.',
  },
  {
    title: 'VMC Machining',
    color: 'navy',
    desc: 'Advanced Vertical Machining Center operations for precision manufacturing and customized engineering parts.',
  },
  {
    title: 'Boring Machine Job Work',
    color: 'navy',
    desc: 'Precision boring services for components requiring exact dimensions and finishing.',
  },
];

export default function ServiceCards() {
  return (
    <section id="services" className="services">
      <div className="services__track">
        {SERVICES.map((s) => (
          <div className="service-card" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
