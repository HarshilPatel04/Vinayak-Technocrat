export default function Footer() {
  return (
    <footer className="bg-primary text-white py-6">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        {/* Left: Branding */}
        <div className="text-center md:text-left mb-4 md:mb-0">
          <h3 className="text-lg font-semibold">Vinayak Technocrat</h3>
          <p className="text-sm text-white/80">
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        {/* Right: Quote */}
        <p className="text-sm text-white/80 italic text-center md:text-right max-w-md">
          “Engineering is not only the study of 45 subjects but it is moral studies of intellectual life.”
        </p>
      </div>
    </footer>
  );
}
