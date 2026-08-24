import { useMemo, useState } from "react";

import Container from "../../../../components/common/Container/Container";
// import Pagination from "";
import VehicleCard  from "../../../../components/vehicle/VehicleCard/VehicleCard";

import VehicleFilters from "../components/VehicleFilters";
import { vehicles } from "../data/Vehicles";

import Pagination from "../../../../components/common/Pagination/Pagination";

import VehicleSort from "../components/VehicleSort";


const initialFilters = {
  minPrice: "",
  maxPrice: "",

  brands: [],

  range: [],

  battery: [],

  bodyTypes: [],

  fastCharging: false,
};

function Cars() {
  const [filters, setFilters] =
    useState(initialFilters);

  const [sort, setSort] =
    useState("recommended");

  const [search, setSearch] =
    useState("");

  const [page, setPage] =
    useState(1);

  const itemsPerPage = 6;


  /* =========================
     UPDATE FILTER
  ========================= */

  function updateFilter(
    field,
    value
  ) {
    setFilters((previous) => ({
      ...previous,

      [field]: value,
    }));

    setPage(1);
  }


  /* =========================
     RESET
  ========================= */

  function resetFilters() {
    setFilters(initialFilters);

    setSearch("");

    setSort("recommended");

    setPage(1);
  }


  /* =========================
     FILTER + SEARCH
  ========================= */

  const filteredVehicles =
    useMemo(() => {

      let result =
        vehicles.filter(
          (vehicle) =>
            vehicle.type === "car"
        );


      /* Search */

      if (search.trim()) {

        const query =
          search
            .toLowerCase()
            .trim();

        result =
          result.filter(
            (vehicle) =>
              vehicle.name
                .toLowerCase()
                .includes(query) ||
              vehicle.brand
                .toLowerCase()
                .includes(query)
          );
      }


      /* Price */

      if (filters.minPrice) {

        result =
          result.filter(
            (vehicle) =>
              vehicle.price >=
              Number(
                filters.minPrice
              )
          );
      }

      if (filters.maxPrice) {

        result =
          result.filter(
            (vehicle) =>
              vehicle.price <=
              Number(
                filters.maxPrice
              )
          );
      }


      /* Brand */

      if (
        filters.brands.length > 0
      ) {

        result =
          result.filter(
            (vehicle) =>
              filters.brands.includes(
                vehicle.brand
              )
          );
      }


      /* Range */

      if (
        filters.range.length > 0
      ) {

        result =
          result.filter(
            (vehicle) =>
              filters.range.some(
                (range) => {

                  if (range === "300") {
                    return (
                      vehicle.range >= 300
                    );
                  }

                  if (range === "400") {
                    return (
                      vehicle.range >= 400
                    );
                  }

                  if (range === "500") {
                    return (
                      vehicle.range >= 500
                    );
                  }

                  return true;
                }
              )
          );
      }


      /* Battery */

      if (
        filters.battery.length > 0
      ) {

        result =
          result.filter(
            (vehicle) =>
              filters.battery.some(
                (battery) => {

                  if (
                    battery === "40"
                  ) {
                    return (
                      vehicle.battery < 40
                    );
                  }

                  if (
                    battery === "60"
                  ) {
                    return (
                      vehicle.battery >= 40 &&
                      vehicle.battery <= 60
                    );
                  }

                  if (
                    battery === "60+"
                  ) {
                    return (
                      vehicle.battery > 60
                    );
                  }

                  return true;
                }
              )
          );
      }


      /* Body type */

      if (
        filters.bodyTypes.length > 0
      ) {

        result =
          result.filter(
            (vehicle) =>
              filters.bodyTypes.includes(
                vehicle.bodyType
              )
          );
      }


      /* Fast charging */

      if (
        filters.fastCharging
      ) {

        result =
          result.filter(
            (vehicle) =>
              vehicle.fastCharging
          );
      }


      /* Sorting */

      switch (sort) {

        case "price-low":

          result.sort(
            (a, b) =>
              a.price - b.price
          );

          break;


        case "price-high":

          result.sort(
            (a, b) =>
              b.price - a.price
          );

          break;


        case "range-high":

          result.sort(
            (a, b) =>
              b.range - a.range
          );

          break;


        case "rating":

          result.sort(
            (a, b) =>
              b.rating - a.rating
          );

          break;


        case "newest":

          result.sort(
            (a, b) =>
              b.year - a.year
          );

          break;


        default:
          break;
      }

      return result;

    }, [
      filters,
      search,
      sort,
    ]);


  /* =========================
     PAGINATION
  ========================= */

  const totalPages =
    Math.ceil(
      filteredVehicles.length /
        itemsPerPage
    );


  const startIndex =
    (page - 1) *
    itemsPerPage;


  const currentVehicles =
    filteredVehicles.slice(
      startIndex,
      startIndex + itemsPerPage
    );


  return (
    <div className="bg-gray-50 py-8">

      <Container>

        {/* HEADER */}

        <div className="mb-8">

          <p className="text-[10px] uppercase tracking-wider text-gray-400">
            Electric Vehicles
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900">
            Electric Cars
          </h1>

          <p className="mt-2 max-w-2xl text-xs leading-5 text-gray-500">
            Explore electric cars from leading
            brands and find the perfect EV for
            your needs.
          </p>

        </div>


        {/* SEARCH */}

        <div className="mb-6">

          <div className="flex h-10 max-w-xl items-center gap-2 rounded-md border border-gray-200 bg-white px-3">

            <span className="text-gray-400">
              ⌕
            </span>

            <input
              type="search"
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              placeholder="Search by brand or model..."
              className="w-full bg-transparent text-xs outline-none placeholder:text-gray-400"
            />

          </div>

        </div>


        {/* CONTENT */}

        <div className="flex flex-col gap-6 lg:flex-row">

          {/* FILTERS */}

          <VehicleFilters
            filters={filters}
            onChange={updateFilter}
            onReset={resetFilters}
          />


          {/* RESULTS */}

          <div className="min-w-0 flex-1">

            <VehicleSort
              value={sort}
              onChange={(value) => {
                setSort(value);
                setPage(1);
              }}
              resultCount={
                filteredVehicles.length
              }
            />


            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

              {currentVehicles.map(
                (vehicle) => (
                  <VehicleCard
                    key={vehicle.id}
                    vehicle={vehicle}
                  />
                )
              )}

            </div>


            {currentVehicles.length ===
              0 && (

              <div className="mt-5 flex min-h-60 items-center justify-center rounded-lg border border-dashed border-gray-300 bg-white">

                <div className="text-center">

                  <p className="text-sm font-medium text-gray-700">
                    No vehicles found
                  </p>

                  <p className="mt-1 text-[10px] text-gray-400">
                    Try changing your filters.
                  </p>

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-4 rounded-md bg-primary px-4 py-2 text-[10px] text-white"
                  >
                    Clear Filters
                  </button>

                </div>

              </div>
            )}


            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />

          </div>

        </div>

      </Container>

    </div>
  );
}

export default Cars;