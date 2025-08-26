import { ShieldCheckIcon, ClockIcon, UsersIcon } from "@heroicons/react/solid";

const features = [
  {
    title: "Reliable & On-Time",
    description: "We respect deadlines and deliver exceptional quality without compromise.",
    icon: <ClockIcon className="h-8 w-8 text-accent" />,
  },
  {
    title: "Trusted Expertise",
    description: "Decades of experience across multidisciplinary engineering projects.",
    icon: <ShieldCheckIcon className="h-8 w-8 text-accent" />,
  },
  {
    title: "Client-Centric Approach",
    description: "Your success is our success — we collaborate and communicate transparently.",
    icon: <UsersIcon className="h-8 w-8 text-accent" />,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">
          Why <span className="text-accent">Choose Us</span>
        </h2>
        <p className="text-secondary mb-12 max-w-2xl mx-auto">
          Vinayak Technocrat stands apart with a legacy of performance, precision, and people-first consulting.
        </p>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-neutral rounded-2xl p-6 text-left shadow-md border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition duration-300"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-primary mb-2">
                {feature.title}
              </h3>
              <p className="text-secondary">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
