export default function Footer() {
  return (
    <footer className="w-full bg-zinc-50 border-t border-zinc-200">
      <div className="
        max-w-7xl mx-auto px-6
        py-6 sm:py-8
        flex flex-col md:flex-row
        justify-between items-center
        gap-3 md:gap-4
        text-center md:text-left
      ">
        
        {/* Company */}
        <p className="text-zinc-600 text-sm leading-relaxed">
          © {new Date().getFullYear()}{" "}
          <span className="text-sky-600 font-medium">
            ALKE Fire Protection
          </span>. All rights reserved.
        </p>

        {/* Small note */}
        <p className="text-zinc-500 text-sm">
          Industrial Fire Safety Solutions
        </p>

      </div>
    </footer>
  );
}
