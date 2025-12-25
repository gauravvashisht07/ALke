import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import products from "@/data/products";
import clients from "@/data/clients";
import testimonials from "@/data/testimonials";
import stats from "@/data/stats";




export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white text-zinc-800 pt-20 md:pt-24">

        {/* ================= HERO SECTION ================= */}
        <section
          id="home"
          className="w-full pt-16 pb-20 md:pt-20 md:pb-24 relative overflow-hidden"
        >
          {/* Sky-blue glow */}
          <div className="absolute top-0 left-0 w-[220px] h-[220px] md:w-[280px] md:h-[280px] bg-sky-200/50 rounded-full blur-3xl"></div>

          <div className="max-w-7xl mx-auto px-6 relative">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
              Industrial{" "}
              <span className="text-sky-600">Fire Protection</span>
              <br />
              You Can Trust
            </h1>

            <p className="mt-5 text-base sm:text-lg text-zinc-600 max-w-2xl">
              ALKE Fire Protection is a trusted manufacturer of fire-retardant
              uniforms, protective clothing, and industrial fire safety
              solutions.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button className="px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white rounded-lg font-medium">
                View Products
              </button>

              <a
                href="/catalog/ALKE-Fire-Protection-Catalog.pdf"
                download
                className="px-6 py-3 border border-zinc-300 text-zinc-700 hover:border-sky-600 rounded-lg font-medium inline-block"
              >
                Download Catalog
              </a>

            </div>
          </div>
        </section>

        {/* ================= ABOUT SECTION ================= */}
        <section id="about" className="w-full bg-white py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              About <span className="text-sky-600">ALKE Fire Protection</span>
            </h2>

            <p className="mt-6 text-zinc-600 max-w-3xl leading-relaxed">
              ALKE Fire Protection is a manufacturer and supplier of industrial
              fire safety products with years of experience in delivering
              reliable fire-retardant uniforms, protective clothing, and safety
              solutions.
            </p>

            <p className="mt-4 text-zinc-500 max-w-3xl leading-relaxed">
              We focus on understanding customer requirements and delivering
              high-quality products that meet safety standards and industrial
              needs.
            </p>
          </div>
        </section>

        {/* ================= PRODUCTS SECTION ================= */}
        <section id="products" className="w-full py-20 md:py-32 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-10 md:mb-12">
              Our <span className="text-sky-600">Products</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="
                    bg-white border border-zinc-200 rounded-xl
                    p-5 sm:p-6
                    transition-all duration-300
                    hover:border-sky-400
                    hover:-translate-y-1
                    hover:shadow-[0_10px_30px_rgba(56,189,248,0.25)]
                  "
                >
                  <h3 className="text-lg sm:text-xl font-semibold mb-3 text-zinc-800">
                    {product.title}
                  </h3>
                  <p className="text-zinc-600 text-sm">
                    {product.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CLIENTS SECTION ================= */}
        <section
          id="clients"
          className="w-full py-20 md:py-28 bg-white"
        >
          <div className="max-w-7xl mx-auto px-6">

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-bold text-center">
              Trusted by <span className="text-sky-600">Industry Leaders</span>
            </h2>

            {/* Subheading */}
            <p className="mt-3 text-zinc-600 text-center max-w-2xl mx-auto">
              We proudly serve industrial clients across manufacturing, energy,
              infrastructure, and heavy industries.
            </p>

            {/* Clients Grid */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
              {clients.map((client) => (
                <div
                  key={client.id}
                  className="
            bg-zinc-50 border border-zinc-200
            rounded-xl py-5 px-4
            text-center text-zinc-700 font-medium
            transition-all duration-300
            hover:border-sky-400
            hover:bg-white
            hover:shadow-md
          "
                >
                  {client.name}
                </div>
              ))}
            </div>

            {/* Trust Badge */}
            <div className="mt-10 flex justify-center">
              <div className="inline-flex items-center gap-2 bg-sky-50 text-sky-700 px-4 py-2 rounded-full text-sm font-medium">
                ✔ Trusted by 150+ Industrial Clients
              </div>
            </div>

          </div>
        </section>

        {/* ================= TESTIMONIALS SECTION ================= */}
        <section id="testimonials" className="w-full py-20 md:py-28 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-6">

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-bold text-center">
              What Our <span className="text-sky-600">Clients Say</span>
            </h2>

            {/* Subheading */}
            <p className="mt-3 text-zinc-600 text-center max-w-2xl mx-auto">
              Trusted feedback from industry professionals who rely on our fire safety solutions.
            </p>

            {/* Testimonials Grid */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="
            bg-white border border-zinc-200 rounded-xl
            p-6 sm:p-8
            transition-all duration-300
            hover:shadow-md
          "
                >
                  {/* Quote */}
                  <div className="mb-3 text-sky-600 text-3xl leading-none">“</div>

                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-4" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={`text-lg ${i < t.rating ? "text-sky-500" : "text-zinc-300"
                          }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>

                  {/* Message */}
                  <p className="text-zinc-600 mb-6 leading-relaxed">
                    {t.message}
                  </p>

                  {/* Client Info */}
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center text-sky-600 font-bold">
                      {t.name.charAt(0)}
                    </div>

                    <div>
                      <p className="font-semibold text-zinc-800">{t.name}</p>
                      <p className="text-sm text-zinc-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>


        {/* ================= STATS SECTION ================= */}


        <section className="w-full py-16 md:py-24 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-6">

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-bold text-center">
              Our <span className="text-sky-600">Impact</span> at a Glance
            </h2>

            {/* Subheading */}
            <p className="mt-3 text-zinc-600 text-center">
              Delivering Safety at Scale
            </p>

            {/* Stats Grid */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.id}
                    className="
              bg-white border border-zinc-200 rounded-xl
              p-6 text-center
              transition hover:shadow-md
            "
                  >
                    {/* Icon */}
                    <div className="flex justify-center mb-4">
                      <Icon className="text-sky-600 text-3xl" />
                    </div>

                    {/* Value */}
                    <p className="text-2xl md:text-3xl font-extrabold text-zinc-800">
                      {stat.value}
                    </p>

                    {/* Label */}
                    <p className="mt-2 text-sm md:text-base text-zinc-600">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>
        </section>


        {/* ================= CONTACT SECTION ================= */}
        <section id="contact" className="w-full py-20 md:py-32 bg-zinc-100">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-10 md:mb-12">
              Contact <span className="text-sky-600">Us</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
              {/* Left */}
              <div>
                <p className="text-zinc-600 mb-6 max-w-md">
                  Reach out to ALKE Fire Protection for industrial fire safety
                  solutions, product inquiries, or business collaborations.
                </p>

                <ul className="space-y-4 text-zinc-600">
                  <li>
                    <span className="font-medium text-zinc-800">Address:</span>
                    <br />
                    Thane, Maharashtra, India
                  </li>
                  <li>
                    <span className="font-medium text-zinc-800">Phone:</span>
                    <br />
                    +91 97699 93927
                  </li>
                  <li>
                    <span className="font-medium text-zinc-800">Email:</span>
                    <br />
                    tcgsharma@gmail.com
                  </li>
                </ul>
              </div>

              {/* Right */}
              <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-semibold mb-4">
                  Let’s Work Together
                </h3>

                <p className="text-zinc-600 mb-6">
                  Contact us today to discuss your fire protection requirements
                  and get expert guidance.
                </p>

                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=tcgsharma@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white rounded-lg font-medium"
                >
                  Send Email
                </a>

              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
