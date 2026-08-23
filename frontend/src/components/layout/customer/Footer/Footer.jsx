import {
  Link,
} from "react-router-dom";

import Container from "../../../common/Container/Container";

function Footer() {
  return (
    <footer className="bg-primary text-white">

      {/* CTA */}

      <section className="border-b border-gray-700">

        <Container>

          <div className="flex min-h-[110px] flex-col items-start justify-center gap-5 py-6 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <h2 className="text-lg font-semibold">
                Drive Your Dream EV Today
              </h2>

              <p className="mt-1 text-[10px] text-gray-400">
                Explore transparent options,
                secure checkouts, and custom
                warranty specs.
              </p>

            </div>

            <button
              type="button"
              className="rounded-md bg-white px-4 py-2 text-[10px] font-medium text-gray-900 transition hover:bg-gray-100"
            >
              Book Appointment
            </button>

          </div>

        </Container>

      </section>


      {/* Footer content */}

      <section className="py-10">

        <Container>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">

            {/* Brand */}

            <div className="lg:col-span-2">

              <Link
                to="/"
                className="text-base font-bold"
              >
                ⚡ AutoMart
              </Link>

              <p className="mt-3 max-w-xs text-[10px] leading-5 text-gray-400">
                Your trusted marketplace for
                electric cars, bikes, and green
                transportation.
              </p>

              <p className="mt-4 text-[9px] text-gray-500">
                © 2026 AutoMart. All rights reserved.
              </p>

            </div>


            {/* Quick links */}

            <div>

              <h3 className="text-xs font-semibold">
                Quick Links
              </h3>

              <div className="mt-4 flex flex-col gap-2">

                <Link
                  to="/cars"
                  className="text-[10px] text-gray-400 hover:text-white"
                >
                  Electric Cars
                </Link>

                <Link
                  to="/bikes"
                  className="text-[10px] text-gray-400 hover:text-white"
                >
                  Electric Bikes
                </Link>

                <Link
                  to="/ev"
                  className="text-[10px] text-gray-400 hover:text-white"
                >
                  EV Guide
                </Link>

                <Link
                  to="/about"
                  className="text-[10px] text-gray-400 hover:text-white"
                >
                  About Us
                </Link>

              </div>

            </div>


            {/* Customer service */}

            <div>

              <h3 className="text-xs font-semibold">
                Customer Service
              </h3>

              <div className="mt-4 flex flex-col gap-2">

                <Link
                  to="/contact"
                  className="text-[10px] text-gray-400 hover:text-white"
                >
                  Contact Us
                </Link>

                <Link
                  to="/faq"
                  className="text-[10px] text-gray-400 hover:text-white"
                >
                  FAQs
                </Link>

                <Link
                  to="/terms"
                  className="text-[10px] text-gray-400 hover:text-white"
                >
                  Terms
                </Link>

                <Link
                  to="/privacy"
                  className="text-[10px] text-gray-400 hover:text-white"
                >
                  Privacy
                </Link>

              </div>

            </div>


            {/* Newsletter */}

            <div>

              <h3 className="text-xs font-semibold">
                Newsletter
              </h3>

              <p className="mt-4 text-[10px] text-gray-400">
                Get the latest EV news and offers.
              </p>

              <div className="mt-3 flex h-8 overflow-hidden rounded-md border border-gray-700">

                <input
                  type="email"
                  placeholder="Your email"
                  className="min-w-0 flex-1 bg-gray-800 px-2 text-[9px] text-white outline-none placeholder:text-gray-500"
                />

                <button
                  type="button"
                  className="w-9 bg-gray-700 text-xs hover:bg-gray-600"
                >
                  →
                </button>

              </div>

            </div>

          </div>

        </Container>

      </section>

    </footer>
  );
}

export default Footer;