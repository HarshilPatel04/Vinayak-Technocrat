import { BriefcaseIcon, UserGroupIcon, ChartBarIcon } from "@heroicons/react/solid";

const stats = [
  {
    label: "Projects Completed",
    value: "250+",
    icon: <BriefcaseIcon className="h-8 w-8 text-accent" />,
  },
  {
    label: "Clients Served",
    value: "120+",
    icon: <UserGroupIcon className="h-8 w-8 text-accent" />,
  },
  {
    label: "Years of Experience",
    value: "10+",
    icon: <ChartBarIcon className="h-8 w-8 text-accent" />,
  },
];

export default function KeyStats() {
  return (
    <section id="stats" className="py-20">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-primary">
          Our <span className="text-accent">Impact</span> in Numbers
        </h2>

        {/* Stat Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-neutral rounded-2xl p-8 shadow-md border border-gray-200 hover:shadow-xl transition duration-300"
              data-aos="zoom-in"
              data-aos-delay={index * 150}
            >
              <div className="flex justify-center mb-4">{stat.icon}</div>
              <h3 className="text-4xl font-extrabold text-primary">{stat.value}</h3>
              <p className="text-secondary mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
