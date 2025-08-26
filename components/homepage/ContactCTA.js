import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="bg-gradient-to-r from-primary to-accent text-white py-20">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
          Ready to Collaborate with Experts?
        </h2>
        <p className="mb-8 text-white/90 text-lg">
          Let's discuss how Vinayak Technocrat can assist in your next engineering endeavor.
        </p>

        {/* ✅ Corrected Link for Next.js 13+ */}
        <Link
          href="/contact"
          className="inline-block bg-white text-primary font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-neutral transition duration-300"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
