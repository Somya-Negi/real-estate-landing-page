function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">

        {/* Main Footer */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white">
                <span className="text-lg font-bold text-[#C9A227]">
                  R
                </span>
              </div>

              <span className="text-xl font-semibold tracking-tight">
                RealEstate
              </span>
            </a>

            <p className="mt-5 max-w-md text-sm leading-6 text-slate-400">
              Helping you discover thoughtfully selected properties and find
              a place that truly feels like home.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#C9A227]">
              Explore
            </h3>

            <div className="mt-5 flex flex-col gap-3">
              <a
                href="#"
                className="text-sm text-slate-400 transition hover:text-white"
              >
                Home
              </a>

              <a
                href="#properties"
                className="text-sm text-slate-400 transition hover:text-white"
              >
                Properties
              </a>

              <a
                href="#about"
                className="text-sm text-slate-400 transition hover:text-white"
              >
                About Us
              </a>

              <a
                href="#contact"
                className="text-sm text-slate-400 transition hover:text-white"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#C9A227]">
              Contact
            </h3>

            <div className="mt-5 flex flex-col gap-3">
              <a
                href="mailto:hello@realestate.com"
                className="text-sm text-slate-400 transition hover:text-white"
              >
                hello@realestate.com
              </a>

              <a
                href="tel:+911234567890"
                className="text-sm text-slate-400 transition hover:text-white"
              >
                +91 12345 67890
              </a>

              <p className="text-sm leading-6 text-slate-400">
                New Delhi, India
              </p>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-6 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs text-slate-500">
            © 2026 RealEstate. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a
              href="#"
              className="text-xs text-slate-500 transition hover:text-white"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="text-xs text-slate-500 transition hover:text-white"
            >
              Terms of Service
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;