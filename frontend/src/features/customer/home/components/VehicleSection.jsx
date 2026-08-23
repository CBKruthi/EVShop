import Container from "../../../../components/common/Container/Container";

import VehicleGrid from "../../../../components/vehicle/VehicleGrid/VehicleGrid";

function VehicleSection({
  title,
  subtitle,
  vehicles,
  viewAllLink = "#",
}) {
  return (
    <section className="py-10">

      <Container>

        {/* HEADER */}

        <div className="mb-5 flex items-end justify-between">

          <div>

            <h2 className="text-xl font-bold tracking-tight text-gray-900">
              {title}
            </h2>

            {subtitle && (
              <p className="mt-1 text-[10px] text-gray-400">
                {subtitle}
              </p>
            )}

          </div>


          <a
            href={viewAllLink}
            className="text-[10px] font-medium text-gray-500 hover:text-gray-900"
          >
            View All →
          </a>

        </div>


        {/* GRID */}

        <VehicleGrid
          vehicles={vehicles}
        />

      </Container>

    </section>
  );
}

export default VehicleSection;