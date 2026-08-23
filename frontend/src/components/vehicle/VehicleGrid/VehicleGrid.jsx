import VehicleCard from "../VehicleCard/VehicleCard";

function VehicleGrid({
  vehicles = [],
}) {
  if (vehicles.length === 0) {
    return (
      <div className="flex min-h-40 items-center justify-center rounded-lg border border-dashed border-gray-300">
        <p className="text-xs text-gray-400">
          No vehicles available.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {vehicles.map((vehicle) => (
        <VehicleCard
          key={vehicle.id}
          vehicle={vehicle}
        />
      ))}
    </div>
  );
}

export default VehicleGrid;