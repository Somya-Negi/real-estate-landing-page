function Benefits() {
  const benefits = [
    {
      number: "01",
      title: "Curated Properties",
      description:
        "Explore carefully selected properties in desirable locations that match your lifestyle and expectations.",
    },
    {
      number: "02",
      title: "Trusted Guidance",
      description:
        "Get professional support throughout your property journey, from discovery to making the right decision.",
    },
    {
      number: "03",
      title: "Transparent Process",
      description:
        "Enjoy a straightforward experience with clear property information and no unnecessary complications.",
    },
    {
      number: "04",
      title: "Prime Locations",
      description:
        "Discover homes in thoughtfully chosen neighborhoods with excellent connectivity and long-term potential.",
    },
  ];

  return (
    <section
      id="about"
      className="bg-white px-6 py-20 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto max-w-2xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A227]">
            Why Choose Us
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Everything you need to find the right place.
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            We make the property search simple, transparent, and focused on
            helping you find a home that truly fits your needs.
          </p>

        </div>

        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">

          {benefits.map((benefit) => (
            <div
              key={benefit.number}
              className="group border-t border-slate-200 pt-6"
            >

              <span className="text-sm font-semibold text-[#C9A227]">
                {benefit.number}
              </span>


              <h3 className="mt-4 text-xl font-semibold text-slate-900">
                {benefit.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {benefit.description}
              </p>

              <div className="mt-6 h-px w-0 bg-[#C9A227] transition-all duration-300 group-hover:w-12" />
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Benefits;