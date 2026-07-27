import "./About.css";


import visionIcon from "../assets/icons/vision.png";
import missionIcon from "../assets/icons/mission.png";
import valuesIcon from "../assets/icons/corevalues.png";
const pillars = [
  {
    title: "Vision",
    icon: visionIcon,
    description:
      "To be a trusted leader in precision engineering, delivering innovative and reliable manufacturing solutions. We strive to set new benchmarks in quality, precision, and customer satisfaction.",
  },
  {
    title: "Mission",
    icon: missionIcon,
    description:
      "To deliver precision CNC, VMC, boring, milling, drilling, and custom machining solutions with exceptional quality. We are committed to timely delivery, continuous innovation, and complete customer satisfaction.",
  },
  {
    title: "Core Values",
    icon: valuesIcon,
    description:
      "Built on Precision, Quality, Integrity, Innovation, and Customer Commitment. Our values inspire every decision, ensuring dependable engineering solutions and lasting relationships.",
  },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="section about__inner">

        <div className="about__card">
          <h2>About Company</h2>

          <p>
            Established in 2000 by Hasmukhbhai Patel, Marutinandan Engineering
            Works has grown into a trusted name in precision engineering and
            machining. Built on the core values of quality, integrity, and
            innovation, the company is dedicated to delivering reliable
            manufacturing solutions tailored to customer needs.
          </p>

          <br />

          <p>
            Today, Hasmukhbhai Patel, Hiten H. Patel, and Lokesh Patel lead the
            company with a shared commitment to excellence, ensuring every
            project reflects superior craftsmanship, advanced technology, and
            lasting customer satisfaction.
          </p>
        </div>

        <div className="about__pillars">
          {pillars.map((pillar) => (
            <div className="pillar" key={pillar.title}>

              <div className="pillar__icon">
                <img
                  src={pillar.icon}
                  alt={pillar.title}
                  draggable="false"
                />
              </div>

              <h3>{pillar.title}</h3>

              <p>{pillar.description}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}