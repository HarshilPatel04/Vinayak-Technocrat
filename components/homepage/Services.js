import { CogIcon, LightningBoltIcon, OfficeBuildingIcon } from "@heroicons/react/solid";

const services = [
  {
    title: "Mechanical Engineering",
    description: "Precision systems and innovative mechanical solutions for industries of all scales.",
    icon: <CogIcon className="h-8 w-8 text-accent" />,
  },
  {
    title: "Electrical Engineering",
    description: "Design and implementation of efficient electrical and automation systems.",
    icon: <LightningBoltIcon className="h-8 w-8 text-accent" />,
  },
  {
    title: "Civil Engineering",
    description: "Reliable civil infrastructure design and execution strategies for urban projects.",
    icon: <OfficeBuildingIcon className="h-8 w-8 text-accent" />,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">
          Our <span className="text-accent">Services</span>
        </h2>
        <p className="text-secondary mb-12 max-w-2xl mx-auto">
          Expert solutions in mechanical, electrical, and civil engineering — delivered with precision and care.
        </p>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 text-left shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transform transition-all duration-300"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-primary mb-2">
                {service.title}
              </h3>
              <p className="text-secondary">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
