function VehicleSort({
  value,
  onChange,
  resultCount,
}) {
  return (
    <div className="flex items-center justify-between gap-4">

      <p className="text-[10px] text-gray-400">
        {resultCount} EVs found
      </p>

      <div className="flex items-center gap-2">

        <span className="text-[10px] text-gray-400">
          Sort by
        </span>

        <select
          value={value}
          onChange={(e) =>
            onChange(e.target.value)
          }
          className="rounded-md border border-gray-200 bg-white px-3 py-2 text-[10px] text-gray-700 outline-none"
        >
          <option value="recommended">
            Recommended
          </option>

          <option value="price-low">
            Price: Low to High
          </option>

          <option value="price-high">
            Price: High to Low
          </option>

          <option value="range-high">
            Range: High to Low
          </option>

          <option value="rating">
            Rating
          </option>

          <option value="newest">
            Newest
          </option>

        </select>

      </div>

    </div>
  );
}

export default VehicleSort;