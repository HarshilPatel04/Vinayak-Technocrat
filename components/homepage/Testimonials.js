const testimonials = [
  {
    name: "Rahul Mehta",
    role: "Project Manager, InfraBuild Co.",
    quote: "Vinayak Technocrat delivered flawless engineering support during a critical phase. Their commitment and clarity truly set them apart.",
  },
  {
    name: "Anjali Desai",
    role: "Director, PowerGrid Engineering",
    quote: "Their team is fast, responsive, and always aligned with our expectations. Highly recommended for technical consulting.",
  },
  {
    name: "Suresh Iyer",
    role: "Head of Development, CityStruct Inc.",
    quote: "From structural calculations to site coordination, they brought reliability and precision every step of the way.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-primary">
          What Our <span className="text-accent">Clients Say</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 text-left shadow-md border border-gray-200 hover:shadow-lg transition duration-300"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <p className="text-secondary italic mb-4">"{t.quote}"</p>
              <div>
                <h4 className="text-lg font-semibold text-primary">{t.name}</h4>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
