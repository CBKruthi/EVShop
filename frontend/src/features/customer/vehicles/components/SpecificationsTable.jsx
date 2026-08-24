function SpecificationsTable({
  vehicle,
}) {
  const specs =
    vehicle.specifications || {};

  const rows = [
    [
      "Battery Capacity",
      specs.batteryCapacity,
    ],
    [
      "ARAI Certified Range",
      specs.araiCertifiedRange,
    ],
    [
      "Max Motor Power",
      specs.maxMotorPower,
    ],
    [
      "Acceleration 0-100",
      specs.acceleration,
    ],
    [
      "Transmission",
      specs.transmission,
    ],
    [
      "Drive Train",
      specs.driveTrain,
    ],
    [
      "Charging AC Spec",
      specs.chargingAC,
    ],
    [
      "Charging DC Fast",
      specs.chargingDC,
    ],
  ];

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5">

      <h2 className="text-sm font-bold text-gray-900">
        Detailed Specifications
      </h2>

      <div className="mt-4 overflow-hidden rounded border border-gray-100">

        {rows.map(
          ([label, value]) => (
            <div
              key={label}
              className="grid grid-cols-2 border-b border-gray-100 last:border-b-0"
            >

              <div className="bg-gray-50 px-3 py-2.5 text-[9px] text-gray-500">
                {label}
              </div>

              <div className="px-3 py-2.5 text-right text-[9px] font-medium text-gray-700">
                {value || "—"}
              </div>

            </div>
          )
        )}

      </div>

    </div>
  );
}

export default SpecificationsTable;