import { Link } from "react-router-dom";

function VehicleOverview({
  vehicle,
}) {
  const formattedPrice =
    `₹${vehicle.price.toLocaleString("en-IN")}`;

  return (
    <div className="flex h-full flex-col">

      {/* Brand */}

      <p className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
        {vehicle.brand} Electric
      </p>


      {/* Name */}

      <h1 className="m-2 text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
        {vehicle.name}
      </h1>


      {/* Rating */}

      <div className="mt-2 flex items-center gap-2">

        <div className="flex text-yellow-500">
          {"★★★★★".split("").map(
            (_, index) => (
              <span
                key={index}
                className="text-xs"
              >
                ★
              </span>
            )
          )}
        </div>

        <span className="text-[10px] text-gray-500">
          {vehicle.rating}
        </span>

        <span className="text-[10px] text-gray-400">
          ({vehicle.reviews} Customer Reviews)
        </span>

      </div>


      {/* Price */}

      <div className="mt-5">

        <p className="text-[10px] text-gray-400">
          Ex-Showroom Base Price
        </p>

        <p className="mt-1 text-2xl font-bold text-gray-900">
          {formattedPrice}
        </p>

      </div>


      {/* Quick spec */}

      <div className="mt-5 rounded-md border border-gray-200 p-4">

        <p className="text-lg font-bold text-gray-900">
          {vehicle.range} km
        </p>

        <p className="text-[9px] text-gray-400">
          Certified Range
        </p>

      </div>


      {/* Colors */}

      <div className="mt-6">

        <p className="text-[10px] font-semibold text-gray-700">
          Body Colors Available
        </p>

        <div className="mt-3 flex items-center gap-2">

          {vehicle.colors?.map(
            (color, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Color ${index + 1}`}
                className="h-6 w-6 rounded-full border border-gray-300"
                style={{
                  backgroundColor: color,
                }}
              />
            )
          )}

        </div>

      </div>


      {/* Actions */}

      <div className="mt-auto flex gap-3 pt-7">

        <button
          type="button"
          className="flex-1 rounded-md border border-gray-300 px-4 py-3 text-[10px] font-medium text-gray-700 transition hover:bg-gray-50"
        >
          Add to Compare
        </button>

        <Link
          to={`/vehicles/${vehicle.id}/test-drive`}
          className="flex-1 rounded-md bg-primary px-4 py-3 text-center text-[10px] font-medium text-white transition hover:bg-gray-800"
        >
          Book Test Drive
        </Link>

      </div>

    </div>
  );
}

export default VehicleOverview;