"use client";


import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import products from "@/data/products";
import clients from "@/data/clients";
import testimonials from "@/data/testimonials";
import stats from "@/data/stats";
import Image from "next/image";
import { useState } from "react";







export default function Home() {
  const [showAllProducts, setShowAllProducts] = useState(false);
  return (

    <>
      <Navbar />

      <main className="min-h-screen bg-white text-zinc-800 pt-20 md:pt-24">

        {/* ================= HERO SECTION ================= */}
        <section
          id="home"
          className="w-full pt-28 pb-24 md:pt-36 md:pb-32 relative overflow-hidden bg-white"
        >
          {/* Decorative sky glow */}
          <div className="absolute -top-20 -left-20 w-[360px] h-[360px] bg-sky-200/40 rounded-full blur-3xl"></div>

          <div className="max-w-7xl mx-auto px-6 relative">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight text-zinc-900">
              Industrial{" "}
              <span className="text-sky-600">Fire Protection</span>
              <br className="hidden sm:block" />
              <span className="block mt-2">You Can Trust</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-zinc-600 max-w-2xl">
              ALKE Fire Protection is a trusted manufacturer of fire-retardant uniforms,
              protective clothing, and industrial fire safety solutions.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:gap-6 max-w-md">
              <a
                href="#products"
                className="w-full sm:w-auto text-center px-8 py-4 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-semibold transition"
              >
                View Products
              </a>

              <a
                href="/catalog/ALKE-Fire-Protection-Catalog.pdf"
                download
                className="w-full sm:w-auto text-center px-8 py-4 border border-zinc-300 text-zinc-700 hover:border-sky-600 rounded-xl font-semibold transition"
              >
                Download Catalog
              </a>
            </div>
          </div>
        </section>


        {/* ================= ABOUT SECTION ================= */}
        <section id="about" className="w-full py-20 md:py-28 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-6">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

              {/* Left Content */}
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-zinc-900">
                  About <span className="text-sky-600">ALKE Fire Protection</span>
                </h2>

                <p className="mt-6 text-zinc-600 leading-relaxed">
                  ALKE Fire Protection is a trusted manufacturer and supplier of
                  industrial fire safety products, serving clients across multiple
                  high-risk industries.
                </p>

                <p className="mt-4 text-zinc-600 leading-relaxed">
                  With years of experience, we deliver certified fire-retardant
                  uniforms, protective clothing, and safety solutions that meet
                  strict industrial standards.
                </p>

                {/* Highlights */}
                <ul className="mt-6 space-y-3 text-zinc-700">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 w-2 h-2 bg-sky-600 rounded-full"></span>
                    Certified & compliant fire safety products
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 w-2 h-2 bg-sky-600 rounded-full"></span>
                    Trusted by industrial & infrastructure clients
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 w-2 h-2 bg-sky-600 rounded-full"></span>
                    Focused on quality, durability & safety
                  </li>
                </ul>
              </div>

              {/* Right Visual Card */}
              <div className="bg-white border border-zinc-200 rounded-2xl p-8 shadow-sm">
                <h3 className="text-xl font-semibold text-zinc-900 mb-4">
                  Why Choose Us
                </h3>

                <div className="space-y-4 text-zinc-600">
                  <p>
                    ✔ Industry-compliant fire safety solutions
                  </p>
                  <p>
                    ✔ Reliable manufacturing & timely delivery
                  </p>
                  <p>
                    ✔ Long-term partnerships with clients
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* ================= PRODUCTS SECTION ================= */}
        <section id="products" className="w-full py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6">

            {/* Heading */}
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-900">
                Our <span className="text-sky-600">Products</span>
              </h2>
              <p className="mt-4 text-zinc-600 max-w-2xl mx-auto">
                High-quality fire safety products designed for industrial,
                infrastructure, and high-risk environments.
              </p>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {(showAllProducts ? products : products.slice(0, 4)).map(
                (product) => (
                  <div
                    key={product.id}
                    className="
                      group bg-white border border-zinc-200 rounded-2xl p-6
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:shadow-lg
                      hover:border-sky-400
                    "
                  >
                    {/* Icon Placeholder */}
                    <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-xl bg-sky-50 text-sky-600 font-bold">
                      FP
                    </div>

                    <h3 className="text-lg font-semibold text-zinc-900 mb-2">
                      {product.title}
                    </h3>

                    <p className="text-sm text-zinc-600 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="mt-4">
                      <span className="text-sm font-medium text-sky-600 group-hover:underline">
                        Learn more →
                      </span>
                    </div>
                  </div>
                )
              )}
            </div>

            {/* View All Button – MOBILE ONLY */}
            {!showAllProducts && products.length > 4 && (
              <div className="mt-10 text-center lg:hidden">
                <button
                  onClick={() => setShowAllProducts(true)}
                  className="px-8 py-4 bg-sky-600 text-white rounded-xl font-semibold hover:bg-sky-700 transition"
                >
                  View All Products
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ================= CLIENTS SECTION ================= */}
        <section
          id="clients"
          className="w-full py-20 md:py-28 bg-zinc-50"
        >
          <div className="max-w-7xl mx-auto px-6 text-center">

            <h2 className="text-3xl md:text-4xl font-bold text-zinc-800">
              Our <span className="text-sky-600">Customers</span>
            </h2>

            <p className="mt-4 text-zinc-600 max-w-2xl mx-auto">
              Trusted by industry-leading companies across manufacturing,
              infrastructure, and energy sectors.
            </p>

            {/* Logos Grid */}
            <div
              className="
        mt-14
        grid grid-cols-2
        sm:grid-cols-3
        md:grid-cols-4
        lg:grid-cols-5
        gap-6
      "
            >
              {clients.map((client) => (
                <div
                  key={client.id}
                  className="
            h-28
            bg-white
            border border-zinc-200
            rounded-2xl
            flex items-center justify-center
            shadow-sm
            transition-all duration-300
            hover:shadow-md
            hover:scale-105
          "
                >
                  <Image
                    src={client.logo}
                    alt={client.name}
                    width={120}
                    height={60}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>

          </div>
        </section>


        {/* ================= TESTIMONIALS SECTION ================= */}
        <section id="testimonials" className="w-full py-20 md:py-28 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-6">

            {/* Heading */}
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-900">
                What Our <span className="text-sky-600">Clients Say</span>
              </h2>
              <p className="mt-4 text-zinc-600 max-w-2xl mx-auto">
                Hear from our partners about reliability, safety standards,
                and long-term collaboration.
              </p>
            </div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="
            bg-white
            border border-zinc-200
            rounded-2xl
            p-6 md:p-8
            shadow-sm
            transition-all duration-300
            hover:shadow-md
          "
                >
                  {/* Stars */}
                  <div className="flex items-center mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="text-sky-500 text-lg">
                        ★
                      </span>
                    ))}
                  </div>

                  {/* Message */}
                  <p className="text-zinc-700 leading-relaxed mb-6">
                    “{t.message}”
                  </p>

                  {/* Author */}
                  <div>
                    <p className="font-semibold text-zinc-900">{t.name}</p>
                    <p className="text-sm text-zinc-500">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* ================= IMPACT / STATS SECTION ================= */}
        <section id="impact" className="w-full py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6">

            {/* Heading */}
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-900">
                Our <span className="text-sky-600">Impact</span>
              </h2>
              <p className="mt-4 text-zinc-600 max-w-2xl mx-auto">
                Measurable results that reflect our commitment to safety,
                quality, and long-term partnerships.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">

              {/* Stat 1 */}
              <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 text-center">
                <div className="text-sky-600 text-3xl mb-3">🔥</div>
                <p className="text-3xl md:text-4xl font-extrabold text-zinc-900">
                  150+
                </p>
                <p className="mt-2 text-sm text-zinc-600">
                  Industrial Clients
                </p>
              </div>

              {/* Stat 2 */}
              <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 text-center">
                <div className="text-sky-600 text-3xl mb-3">🧥</div>
                <p className="text-3xl md:text-4xl font-extrabold text-zinc-900">
                  500K+
                </p>
                <p className="mt-2 text-sm text-zinc-600">
                  Protective Garments Delivered
                </p>
              </div>

              {/* Stat 3 */}
              <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 text-center">
                <div className="text-sky-600 text-3xl mb-3">🏭</div>
                <p className="text-3xl md:text-4xl font-extrabold text-zinc-900">
                  10+
                </p>
                <p className="mt-2 text-sm text-zinc-600">
                  Industries Served
                </p>
              </div>

              {/* Stat 4 */}
              <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 text-center">
                <div className="text-sky-600 text-3xl mb-3">📦</div>
                <p className="text-3xl md:text-4xl font-extrabold text-zinc-900">
                  99%
                </p>
                <p className="mt-2 text-sm text-zinc-600">
                  On-Time Delivery
                </p>
              </div>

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
