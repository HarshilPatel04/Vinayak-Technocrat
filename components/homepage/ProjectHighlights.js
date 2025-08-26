const projects = [
  {
    title: "Smart Grid Control Station",
    description: "End-to-end electrical planning and real-time instrumentation setup for a smart energy hub.",
    image: "/projects/project1.jpg",
  },
  {
    title: "Metro Station Structure Design",
    description: "Civil and structural design consultancy for an underground transit corridor in Gujarat.",
    image: "/projects/project2.jpg",
  },
  {
    title: "Industrial Plant Automation",
    description: "Mechanical, electrical, and control systems integration for a pharmaceutical facility.",
    image: "/projects/project3.jpg",
  },
];

export default function ProjectHighlights() {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-primary">
          Project <span className="text-accent">Highlights</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-neutral rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div
                className="h-48 bg-cover bg-center"
                style={{ backgroundImage: `url(${project.image})` }}
              ></div>
              <div className="p-6 text-left">
                <h3 className="text-xl font-semibold text-primary mb-2">{project.title}</h3>
                <p className="text-secondary text-sm">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
