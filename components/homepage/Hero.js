export default function Hero() {
  return (
    <section id="home" className="relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-[-1]"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Strong Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-primary/80 z-0" />

      {/* Glassmorphism Hero Content */}
      <div
        className="relative z-10 max-w-4xl mx-auto mt-32 md:mt-40 px-6 py-12 text-center text-white backdrop-blur-md bg-white/10 rounded-3xl border border-white/20 shadow-2xl"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 font-heading drop-shadow-sm">
          Transforming Ideas<br className="hidden md:block" />
          <span className="text-accent">Into Engineering Excellence</span>
        </h1>

        <p className="text-lg md:text-2xl font-light text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          From civil and mechanical design to electrical, structural, and instrumentation —
          <br className="hidden md:block" />
          <span className="font-medium text-white">Vinayak Technocrat</span> delivers innovative consulting that builds the future.
        </p>

        <a
          href="#contact"
          className="inline-block px-8 py-3 text-base md:text-lg rounded-full font-semibold bg-white text-primary transition hover:shadow-2xl hover:scale-105 hover:bg-accent hover:text-white duration-300"
        >
          Let’s Build Together
        </a>
      </div>

      {/* SVG Bottom Curve */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-[0] z-10">
        <svg
          viewBox="0 0 500 50"
          preserveAspectRatio="none"
          className="w-full h-16"
        >
          <path
            d="M0,0 C150,50 350,0 500,50 L500,00 L0,0 Z"
            className="fill-white"
          />
        </svg>
      </div>
    </section>
  );
}
