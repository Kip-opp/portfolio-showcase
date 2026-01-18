export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#43a047] text-white/90 py-8 border-t border-green-600/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium">
          
          {/* Left Side: Copyright */}
          <div className="flex flex-col md:flex-row items-center gap-2">
            <p>&copy; {currentYear} Google Open Source Portfolio, Showcasing innovation & code.</p>
            <span className="hidden md:inline text-green-200">•</span>
            <p className="opacity-90">Designed & Edited by <span className="font-bold text-white">Denis Kipruto</span></p>
          </div>

          {/* Right Side: Links */}
          <div className="flex gap-6">
            <a href="#" className="hover:text-white hover:underline transition-all">Privacy</a>
            <a href="#" className="hover:text-white hover:underline transition-all">Terms</a>
            <a href="#" className="hover:text-white hover:underline transition-all">Security</a>
          </div>
          
        </div>
      </div>
    </footer>
  );
}
