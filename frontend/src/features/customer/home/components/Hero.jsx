import { Link } from "react-router-dom";

import Container from "../../../../components/common/Container/Container";

function Hero() {
  return (
    <section className="bg-white">

      <Container>

        <div className="grid min-h-[520px] grid-cols-1 items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">

          {/* LEFT CONTENT */}

          <div className="max-w-xl">

            {/* Badge */}

            <span className="inline-flex rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-[10px] font-medium text-gray-600">
              India's EV Marketplace
            </span>


            {/* Heading */}

            <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">

              ZERO EMISSION.
              
              <br />

              <span className="text-gray-500">
                MAXIMUM PERFORMANCE.
              </span>

            </h1>


            {/* Description */}

            <p className="mt-6 max-w-lg text-sm leading-6 text-gray-500">
              Drive into the future with India's largest
              electric vehicle marketplace. Explore,
              compare and find the perfect EV for your
              lifestyle.
            </p>


            {/* Buttons */}

            <div className="mt-7 flex flex-wrap gap-3">

              <Link
                to="/cars"
                className="inline-flex items-center gap-3 rounded-md bg-primary px-5 py-3 text-xs font-medium text-white transition hover:bg-gray-800"
              >
                Explore EVs
                <span>→</span>
              </Link>


              <Link
                to="/compare"
                className="inline-flex items-center gap-3 rounded-md border border-gray-200 px-5 py-3 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Compare EVs
              </Link>

            </div>


            {/* Small stats */}

            <div className="mt-10 flex items-center gap-8 border-t border-gray-100 pt-6">

              <div>
                <p className="text-lg font-bold text-gray-900">
                  500+
                </p>

                <p className="text-[9px] text-gray-400">
                  EV Models
                </p>
              </div>


              <div>
                <p className="text-lg font-bold text-gray-900">
                  50+
                </p>

                <p className="text-[9px] text-gray-400">
                  EV Brands
                </p>
              </div>


              <div>
                <p className="text-lg font-bold text-gray-900">
                  100%
                </p>

                <p className="text-[9px] text-gray-400">
                  Electric
                </p>
              </div>

            </div>

          </div>


          {/* RIGHT IMAGE */}

          <div className="relative">

            <div className="relative h-[280px] overflow-hidden rounded-xl bg-gray-100 sm:h-[350px] lg:h-[430px]">

              {/* Replace this with your actual EV image */}

              <img
                src="/images/growth.png"
                alt="Electric vehicle"
                className="h-full w-full object-cover"
              />


              {/* Image overlay */}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6">

                <p className="text-[10px] uppercase tracking-wider text-white/70">
                  Featured Electric Vehicle
                </p>

                <h2 className="mt-1 text-lg font-semibold text-white">
                  Drive the Future
                </h2>

              </div>

            </div>


            {/* Floating card */}

            <div className="absolute -bottom-5 left-5 rounded-lg border border-gray-200 bg-white p-4 shadow-lg sm:left-8">

              <p className="text-[9px] text-gray-400">
                Starting from
              </p>

              <p className="mt-1 text-sm font-bold text-gray-900">
                ₹7.99 Lakh
              </p>

              <p className="mt-1 text-[9px] text-green-600">
                ✓ Multiple EV options
              </p>

            </div>

          </div>

        </div>

      </Container>

    </section>
  );
}

export default Hero;