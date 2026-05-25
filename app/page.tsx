import Image from "next/image";

export default function Home() {

  const tshirtLink =
    "https://cockroach-sarkaar.myshopify.com/products/unisex-oversized-classic-t-shirt-1";

  const capLink =
    "https://cockroach-sarkaar.myshopify.com/products/baseball-ottoman-cap-1";

  return (
    <main className="bg-black text-[#f3e7cf] overflow-hidden">

      {/* TOP TICKER */}
      <div className="bg-[#efe0c7] text-black border-b border-black">

        <div className="marquee-wrapper">

          <div className="marquee gap-10 py-3 text-sm font-black uppercase tracking-[0.3em]">

            <span>
              SYSTEM FAILED. COCKROACHES ADAPTED. 🪳 VOTE FOR SURVIVAL
            </span>

            <span>
              SYSTEM FAILED. COCKROACHES ADAPTED. 🪳 VOTE FOR SURVIVAL
            </span>

            <span>
              SYSTEM FAILED. COCKROACHES ADAPTED. 🪳 VOTE FOR SURVIVAL
            </span>

            <span>
              SYSTEM FAILED. COCKROACHES ADAPTED. 🪳 VOTE FOR SURVIVAL
            </span>

          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <header className="border-b border-[#1d1d1d] bg-black sticky top-0 z-50 backdrop-blur-xl">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between">

          {/* LOGO */}
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase leading-none">
              COCKROACH
            </h1>

            <p className="text-red-600 uppercase font-black tracking-[0.2em] text-sm sm:text-lg">
              SARKAAR
            </p>
          </div>

          {/* NAV */}
          <nav className="hidden md:flex items-center gap-10 uppercase text-sm tracking-[0.2em] font-bold">

            <a href="#">Home</a>

            <a href="#products">Shop</a>

          </nav>

          {/* RIGHT */}
          <div className="flex items-center gap-5 text-xl sm:text-2xl">

            <button className="cursor-pointer">
              ⌕
            </button>

            <button className="relative cursor-pointer">
              🛒

              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">

        {/* BG */}
        <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] bg-cover bg-center opacity-20"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 px-4 sm:px-6 py-14 md:py-20 relative z-10 items-center overflow-hidden">

          {/* LEFT */}
          <div className="relative z-20 text-center lg:text-left">

            <div className="flex justify-center lg:justify-start items-center gap-3 mb-6 uppercase font-black tracking-[0.3em] text-red-600 text-sm sm:text-base">

              <span>★</span>

              <span>AB KI BAAR</span>

              <span>★</span>

            </div>

            <h1 className="text-[3.2rem] sm:text-[4.5rem] md:text-[7rem] font-black uppercase leading-[0.9] text-[#f3e7cf]">
              Cockroach
            </h1>

            <h1 className="text-[3.2rem] sm:text-[4.5rem] md:text-[7rem] font-black uppercase leading-[0.9] text-red-600">
              Sarkaar
            </h1>

            {/* SLOGAN */}
            <div className="mt-8 inline-flex mx-auto lg:mx-0 items-center gap-3 sm:gap-4 bg-[#efe0c7] text-black px-4 sm:px-8 py-3 sm:py-4 uppercase font-black tracking-[0.15em] sm:tracking-[0.25em] text-sm sm:text-xl border border-black">

              <span>★</span>

              <span>Vote For Survival</span>

              <span>★</span>

            </div>

            {/* DESC */}
            <p className="mt-8 text-[#d2c8b8] text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
              They called us pests. We call ourselves The Future.
              Join the movement. Wear the rebellion.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-5 mt-10">

              <a
                href="#products"
                className="bg-red-600 hover:bg-red-700 transition px-6 sm:px-10 py-3 sm:py-4 uppercase font-black tracking-[0.2em] rounded-md text-sm sm:text-base inline-block"
              >
                Shop Now
              </a>

              <div
                className="border border-[#f3e7cf] px-6 sm:px-10 py-3 sm:py-4 uppercase font-black tracking-[0.2em] rounded-md text-sm sm:text-base inline-block"
              >
                Join The Movement
              </div>

            </div>
          </div>

          {/* RIGHT */}
          <div className="relative flex justify-center items-center mt-10 lg:mt-0 overflow-hidden">

            {/* RED CIRCLE */}
            <div className="absolute w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] md:w-[500px] md:h-[500px] bg-red-700 rounded-full blur-sm opacity-80"></div>

            {/* IMAGE */}
            <div className="relative z-10">

              <Image
                src="/images/hero-leader.png"
                alt="hero"
                width={600}
                height={700}
                priority
                loading="eager"
                className="
                  object-contain
                  relative
                  z-10
                  w-[320px]
                  sm:w-[420px]
                  md:w-[520px]
                  lg:w-[620px]
                  h-auto
                "
              />

              {/* PODIUM */}
              <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 bg-black border border-[#444] rounded-full w-24 h-24 sm:w-36 sm:h-36 flex flex-col items-center justify-center z-20">

                <span className="text-3xl sm:text-5xl">
                  🪳
                </span>

                <p className="uppercase text-[8px] sm:text-xs tracking-[0.2em] text-center font-black mt-1 sm:mt-2">
                  Cockroach Sarkaar
                </p>
              </div>
            </div>

            {/* RIGHT CARDS */}
            <div className="hidden lg:flex flex-col gap-4 absolute right-0 top-10 z-20">

              {[
                "Resilient Since Birth",
                "Adaptable Since Always",
                "Oppressed No More",
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-[#efe0c7] text-black uppercase font-black text-2xl px-6 py-5 border-4 border-black rotate-2 max-w-[220px]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RED TICKER */}
      <div className="bg-red-700 border-y border-black">

        <div className="marquee-wrapper">

          <div className="marquee gap-10 py-4 text-[#f3e7cf] uppercase font-black tracking-[0.3em] text-sm sm:text-xl">

            <span>🪳 PROUD TO BE A COCKROACH</span>

            <span>🪳 PROUD TO BE A COCKROACH</span>

            <span>🪳 PROUD TO BE A COCKROACH</span>

            <span>🪳 PROUD TO BE A COCKROACH</span>

          </div>
        </div>
      </div>

      {/* PRODUCTS */}
      <section
        id="products"
        className="relative py-20 sm:py-24 px-4 sm:px-6 bg-[#050505]"
      >

        <div className="absolute inset-0 bg-[url('/images/product-bg.png')] bg-cover bg-center opacity-10"></div>

        <div className="max-w-6xl mx-auto relative z-10">

          {/* TITLE */}
          <div className="text-center mb-16">

            <div className="text-red-600 uppercase tracking-[0.4em] font-black mb-5">
              ★ ★ ★
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-7xl uppercase font-black">
              The <span className="text-red-600">Official</span> Uniform
            </h2>

            <p className="text-[#bcb2a3] mt-4 text-base sm:text-lg">
              Wear it. Live it. Represent the real majority.
            </p>
          </div>

          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* TSHIRT */}
            <a
              href={tshirtLink}
              target="_blank"
              className="bg-[#111] border border-[#252525] rounded-xl overflow-hidden hover:-translate-y-2 transition duration-300 block"
            >

              <div className="relative">

                <span className="absolute top-4 left-4 bg-red-600 px-4 py-1 uppercase text-xs font-black tracking-[0.2em] z-20">
                  Bestseller
                </span>

                <Image
                  src="/images/tshirt.png"
                  alt="shirt"
                  width={700}
                  height={800}
                  className="w-full object-cover"
                />
              </div>

              <div className="p-8 text-center">

                <h3 className="uppercase text-xl sm:text-2xl font-black">
                  Cockroach Sarkaar Oversized Tee
                </h3>

                <p className="mt-3 text-2xl sm:text-3xl font-black">
                  ₹699
                </p>

                <div className="mt-8 w-full bg-red-600 hover:bg-red-700 transition py-4 sm:py-5 uppercase tracking-[0.2em] font-black rounded-md text-sm sm:text-base">
                  Buy Now
                </div>
              </div>
            </a>

            {/* CAP */}
            <a
              href={capLink}
              target="_blank"
              className="bg-[#111] border border-[#252525] rounded-xl overflow-hidden hover:-translate-y-2 transition duration-300 block"
            >

              <div className="relative">

                <span className="absolute top-4 left-4 bg-red-600 px-4 py-1 uppercase text-xs font-black tracking-[0.2em] z-20">
                  Limited Drop
                </span>

                <Image
                  src="/images/cap.png"
                  alt="cap"
                  width={700}
                  height={800}
                  className="w-full object-cover"
                />
              </div>

              <div className="p-8 text-center">

                <h3 className="uppercase text-xl sm:text-2xl font-black">
                  Cockroach Sarkaar Cap
                </h3>

                <p className="mt-3 text-2xl sm:text-3xl font-black">
                  ₹499
                </p>

                <div className="mt-8 w-full bg-red-600 hover:bg-red-700 transition py-4 sm:py-5 uppercase tracking-[0.2em] font-black rounded-md text-sm sm:text-base">
                  Buy Now
                </div>
              </div>
            </a>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#1d1d1d] py-14 px-4 sm:px-6 bg-black">

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 items-start">

          {/* LEFT */}
          <div>

            <h3 className="text-3xl sm:text-4xl font-black uppercase leading-none">
              Cockroach
            </h3>

            <p className="text-red-600 uppercase tracking-[0.2em] font-black text-lg sm:text-xl mt-1">
              Sarkaar
            </p>

            <p className="mt-5 text-[#b9af9e] leading-relaxed text-sm sm:text-base">
              The official uniform of the real survivors.
              Not just a brand. It’s a revolution.
            </p>
          </div>

          {/* CENTER */}
          <div className="text-center">

            <h4 className="uppercase tracking-[0.2em] font-black mb-5 text-lg">
              Official Statement
            </h4>

            <p className="text-[#b9af9e] leading-relaxed text-sm sm:text-base">
              System failed. Cockroaches adapted.
              The movement is inevitable.
            </p>
          </div>

          {/* RIGHT */}
          <div className="text-left md:text-right">

            <h4 className="uppercase tracking-[0.2em] font-black mb-5 text-lg">
              Follow The Movement
            </h4>

            <div className="flex md:justify-end gap-5 text-2xl">
              <span>📸</span>
              <span>🎵</span>
              <span>▶️</span>
              <span>🐦</span>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="max-w-7xl mx-auto border-t border-[#1d1d1d] mt-10 pt-6 flex flex-col md:flex-row items-center justify-between text-[#867d70] uppercase tracking-[0.2em] text-xs gap-4">

          <p>
            © 2026 Cockroach Sarkaar. All Rights Reserved.
          </p>

          <p>
            Proudly Independent. Unapologetically Cockroach.
          </p>
        </div>
      </footer>
    </main>
  );
}