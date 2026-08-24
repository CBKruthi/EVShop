function SafetyFeatures({
  vehicle,
}) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5">

      <h2 className="text-sm font-bold text-gray-900">
        EV Safety & Tech Highlights
      </h2>

      <div className="mt-4 space-y-3">

        {(vehicle.features || []).map(
          (feature) => (
            <div
              key={feature}
              className="flex items-start gap-2"
            >

              <span className="mt-0.5 text-[10px] text-green-600">
                ✓
              </span>

              <span className="text-[9px] leading-4 text-gray-500">
                {feature}
              </span>

            </div>
          )
        )}

      </div>

    </div>
  );
}

export default SafetyFeatures;