import propertyImage from "../assets/images/property2.jpg";

function Properties() {
  const properties = [
    {
      id: 1,
      name: "Modern Villa",
      location: "Golf Course Road, Gurugram",
      type: "Luxury Villa",
      price: "₹2.85 Cr",
      image: propertyImage,
    },
    {
      id: 2,
      name: "Contemporary Residence",
      location: "Sector 57, Gurugram",
      type: "Premium Apartment",
      price: "₹1.65 Cr",
      image: propertyImage,
    },
    {
      id: 3,
      name: "Urban Heights",
      location: "Sector 150, Noida",
      type: "3 BHK Apartment",
      price: "₹1.25 Cr",
      image: propertyImage,
    },
  ];

  return (
    <section
      id="properties"
      className="bg-[#F8F7F4] px-6 py-20 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

       
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A227]">
              Featured Properties
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Spaces worth calling home.
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
              Explore a selection of carefully chosen properties in some of
              the most desirable locations.
            </p>
          </div>

          <a
            href="#contact"
            className="w-fit text-sm font-semibold text-slate-900 transition hover:text-[#C9A227]"
          >
            View All Properties →
          </a>

        </div>

       
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3 lg:mt-16">

          {properties.map((property) => (
            <article
              key={property.id}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

             
              <div className="relative overflow-hidden">
                <img
                  src={property.image}
                  alt={property.name}
                  className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                />

            
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-900 backdrop-blur-sm">
                  {property.type}
                </span>
              </div>

            
              <div className="p-6">

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      {property.name}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      {property.location}
                    </p>
                  </div>

                  <span className="text-sm font-bold text-[#C9A227]">
                    {property.price}
                  </span>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">

                  <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Available Now
                  </span>

                  <a
                    href="#contact"
                    className="text-sm font-semibold text-slate-900 transition hover:text-[#C9A227]"
                  >
                    View Details →
                  </a>

                </div>

              </div>
            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Properties;