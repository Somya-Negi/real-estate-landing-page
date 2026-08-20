function Contact() {
  return (
    <section
      id="contact"
      className="bg-white px-6 py-20 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid overflow-hidden rounded-3xl bg-slate-900 lg:grid-cols-2">

          {/* Left Content */}
          <div className="px-7 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A227]">
              Get In Touch
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to find your next home?
            </h2>

            <p className="mt-5 max-w-lg text-base leading-7 text-slate-400">
              Tell us what you're looking for and our team will help you
              discover properties that match your needs.
            </p>

            {/* Contact Details */}
            <div className="mt-10 space-y-6">

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Email
                </p>

                <a
                  href="mailto:hello@realestate.com"
                  className="mt-1 inline-block text-sm text-white transition hover:text-[#C9A227]"
                >
                  hello@realestate.com
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Phone
                </p>

                <a
                  href="tel:+911234567890"
                  className="mt-1 inline-block text-sm text-white transition hover:text-[#C9A227]"
                >
                  +91 12345 67890
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Location
                </p>

                <p className="mt-1 text-sm text-white">
                  New Delhi, India
                </p>
              </div>

            </div>
          </div>

          {/* Right Form */}
          <div className="bg-[#F8F7F4] px-7 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16">

            <form className="space-y-5">

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-slate-900"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227]"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-900"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227]"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium text-slate-900"
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227]"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-slate-900"
                >
                  How can we help?
                </label>

                <textarea
                  id="message"
                  rows="4"
                  placeholder="Tell us what you're looking for..."
                  className="w-full resize-none rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227]"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full rounded-lg bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-[#C9A227] hover:text-slate-900"
              >
                Send Enquiry
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;