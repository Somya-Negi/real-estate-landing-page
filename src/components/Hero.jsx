import propertyImage1 from "../assets/images/property1.jpg";

function Hero() {
  return (
    <section className="bg-[#F8F7F4]">
      <div className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div className="max-w-xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A227]">
            Find Your Next Home
          </p>

          <h1 className="text-5xl font-bold leading-[1.02] tracking-[-0.03em] text-slate-900 sm:text-6xl lg:text-7xl">
            Find a place
            <br />
            you'll love
            <br />
            to call <span className="text-[#C9A227]">home.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
            Discover thoughtfully selected properties in exceptional locations,
            designed around the way you want to live.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#properties"
              className="rounded-lg bg-slate-900 px-7 py-3.5 text-center text-sm font-semibold text-white transition duration-300 hover:bg-[#C9A227] hover:text-slate-900"
            >
              Explore Properties
            </a>

            <a
              href="#about"
              className="rounded-lg border border-slate-300 px-7 py-3.5 text-center text-sm font-semibold text-slate-900 transition duration-300 hover:border-slate-900 hover:bg-slate-900 hover:text-white"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-3 -top-3 h-24 w-24 rounded-full border border-[#C9A227]/40 sm:-right-5 sm:-top-5" />

          <div className="relative overflow-hidden rounded-3xl shadow-xl">
            <img
              src={propertyImage1}
              alt="Modern luxury property"
              className="h-[450px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[550px] lg:h-[600px]"
            />
          </div>

          <div className="absolute bottom-5 left-5 rounded-xl bg-white px-5 py-4 shadow-lg sm:bottom-7 sm:left-7">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Featured Property
            </p>

            <p className="mt-1 text-sm font-semibold text-slate-900">
              Modern Living, Exceptional Location
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
