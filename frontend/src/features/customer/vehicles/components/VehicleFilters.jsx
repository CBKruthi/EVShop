function VehicleFilters({
  filters,
  onChange,
  onReset,
}) {
  function handleCheckboxChange(
    field,
    value
  ) {
    const currentValues =
      filters[field] || [];

    const exists =
      currentValues.includes(value);

    const updatedValues = exists
      ? currentValues.filter(
          (item) => item !== value
        )
      : [...currentValues, value];

    onChange(field, updatedValues);
  }

  return (
    <aside className="w-full shrink-0 lg:w-60">

      <div className="rounded-lg border border-gray-200 bg-white p-5">

        {/* Header */}

        <div className="flex items-center justify-between">

          <h2 className="text-sm font-semibold text-gray-900">
            Filters
          </h2>

          <button
            type="button"
            onClick={onReset}
            className="text-[10px] text-gray-400 hover:text-gray-900"
          >
            Reset
          </button>

        </div>


        {/* Price */}

        <div className="mt-6 border-t border-gray-100 pt-5">

          <h3 className="text-[11px] font-semibold text-gray-800">
            Price
          </h3>

          <div className="mt-3 grid grid-cols-2 gap-2">

            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice}
              onChange={(e) =>
                onChange(
                  "minPrice",
                  e.target.value
                )
              }
              className="w-full rounded border border-gray-200 px-2 py-2 text-[10px] outline-none focus:border-gray-400"
            />

            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={(e) =>
                onChange(
                  "maxPrice",
                  e.target.value
                )
              }
              className="w-full rounded border border-gray-200 px-2 py-2 text-[10px] outline-none focus:border-gray-400"
            />

          </div>

        </div>


        {/* Brand */}

        <FilterGroup title="Brand">

          {[
            "Tata",
            "Hyundai",
            "Mahindra",
            "MG",
            "Kia",
            "BYD",
            "Citroen",
          ].map((brand) => (

            <FilterCheckbox
              key={brand}
              label={brand}
              checked={filters.brands.includes(
                brand
              )}
              onChange={() =>
                handleCheckboxChange(
                  "brands",
                  brand
                )
              }
            />

          ))}

        </FilterGroup>


        {/* Range */}

        <FilterGroup title="Range">

          <FilterCheckbox
            label="300+ km"
            checked={filters.range.includes(
              "300"
            )}
            onChange={() =>
              handleCheckboxChange(
                "range",
                "300"
              )
            }
          />

          <FilterCheckbox
            label="400+ km"
            checked={filters.range.includes(
              "400"
            )}
            onChange={() =>
              handleCheckboxChange(
                "range",
                "400"
              )
            }
          />

          <FilterCheckbox
            label="500+ km"
            checked={filters.range.includes(
              "500"
            )}
            onChange={() =>
              handleCheckboxChange(
                "range",
                "500"
              )
            }
          />

        </FilterGroup>


        {/* Battery */}

        <FilterGroup title="Battery">

          <FilterCheckbox
            label="Under 40 kWh"
            checked={filters.battery.includes(
              "40"
            )}
            onChange={() =>
              handleCheckboxChange(
                "battery",
                "40"
              )
            }
          />

          <FilterCheckbox
            label="40 - 60 kWh"
            checked={filters.battery.includes(
              "60"
            )}
            onChange={() =>
              handleCheckboxChange(
                "battery",
                "60"
              )
            }
          />

          <FilterCheckbox
            label="60+ kWh"
            checked={filters.battery.includes(
              "60+"
            )}
            onChange={() =>
              handleCheckboxChange(
                "battery",
                "60+"
              )
            }
          />

        </FilterGroup>


        {/* Body type */}

        <FilterGroup title="Body Type">

          {[
            "SUV",
            "Hatchback",
            "Sedan",
          ].map((type) => (

            <FilterCheckbox
              key={type}
              label={type}
              checked={filters.bodyTypes.includes(
                type
              )}
              onChange={() =>
                handleCheckboxChange(
                  "bodyTypes",
                  type
                )
              }
            />

          ))}

        </FilterGroup>


        {/* Fast charging */}

        <FilterGroup title="Charging">

          <FilterCheckbox
            label="Fast Charging"
            checked={filters.fastCharging}
            onChange={() =>
              onChange(
                "fastCharging",
                !filters.fastCharging
              )
            }
          />

        </FilterGroup>

      </div>

    </aside>
  );
}


/* =========================
   Filter Group
========================= */

function FilterGroup({
  title,
  children,
}) {
  return (
    <div className="mt-6 border-t border-gray-100 pt-5">

      <h3 className="mb-3 text-[11px] font-semibold text-gray-800">
        {title}
      </h3>

      <div className="space-y-2">
        {children}
      </div>

    </div>
  );
}


/* =========================
   Checkbox
========================= */

function FilterCheckbox({
  label,
  checked,
  onChange,
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2">

      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-3 w-3 rounded border-gray-300 accent-gray-900"
      />

      <span className="text-[10px] text-gray-500">
        {label}
      </span>

    </label>
  );
}

export default VehicleFilters;