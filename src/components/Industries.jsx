import './Industries.css';

const INDUSTRIES = [
  'Industrial Machinery',
  'Agriculture Machinery',
  'Medical',
  'Automobile',
  'Heavy Engineering',
  'Fabrication',
  'Manufacturing',
  'Pumps & Valves',
  'Electrical Equipment',
];

export default function Industries() {
  return (
    <section className="industries">
      <div className="section">
        <h2 className="section-heading">Industries We Serve</h2>
        <div className="industries__card">
          <ul className="industries__list">
            {INDUSTRIES.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
