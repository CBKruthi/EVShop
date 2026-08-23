// import { Link } from "react-router-dom";

// function VehicleCard({ vehicle }) {
//   const formattedPrice =
//     `₹${vehicle.price.toLocaleString("en-IN")}`;

//   return (
//     <article className="group overflow-hidden rounded-lg border border-gray-200 bg-white transition duration-200 hover:-translate-y-1 hover:shadow-lg">

//       {/* IMAGE */}

//       <div className="relative h-30 overflow-hidden bg-gray-100">

//         <Link to={`/vehicles/${vehicle.id}`}>

//           <img
//             src={vehicle.image}
//             alt={vehicle.name}
//             loading="lazy"
//             className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
//           />

//         </Link>


//         {/* Wishlist */}

//         <button
//           type="button"
//           aria-label={`Add ${vehicle.name} to wishlist`}
//           className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-sm text-gray-600 shadow-sm transition hover:text-red-500"
//         >
//           ♡
//         </button>


//         {/* Type */}

//         <span className="absolute bottom-3 left-3 rounded bg-black/70 px-2 py-1 text-[8px] uppercase tracking-wide text-white">
//           {vehicle.type}
//         </span>

//       </div>


//       {/* CONTENT */}

//       <div className="p-4">

//         {/* Brand */}

//         <p className="text-[9px] font-medium uppercase tracking-wide text-gray-400">
//           {vehicle.brand}
//         </p>


//         {/* Name */}

//         <Link
//           to={`/vehicles/${vehicle.id}`}
//           className="mt-1 block text-sm font-semibold text-gray-900 hover:text-gray-600"
//         >
//           {vehicle.name}
//         </Link>


//         {/* Rating */}

//         <div className="mt-2 flex items-center gap-1">

//           <span className="text-[15px] text-yellow-500">
//             ★
//           </span>

//           <span className="text-[9px] font-medium text-gray-700">
//             {vehicle.rating}
//           </span>

//           <span className="text-[9px] text-gray-400">
//             ({vehicle.reviews})
//           </span>

//         </div>


//         {/* Vehicle information */}

//         <div className="mt-4 grid grid-cols-2 gap-2 border-y border-gray-100 py-3">

//           <div>

//             <p className="mt-1 text-[15px] font-semibold text-gray-800">
//               {vehicle.range} km
//             </p>
//           </div>


//           <div>

//             <p className="mt-1 text-[15px] font-semibold text-gray-800">
//               {vehicle.battery} kWh
//             </p>
//           </div>

//         </div>


//         {/* Price */}

//         <div className="flex items-end justify-between">

//           <div>

//             <p className="text-[8px] text-gray-400">
//               Starting from
//             </p>

//             <p className="mt-1 text-sm font-bold text-gray-900">
//               {formattedPrice}
//             </p>

//           </div>

//           <Link
//             to={`/vehicles/${vehicle.id}`}
//             className="text-[9px] font-medium text-gray-600 hover:text-gray-900"
//           >
//             View →
//           </Link>

//         </div>

//       </div>

//     </article>
//   );
// }

// export default VehicleCard;


import { Link } from "react-router-dom";

function VehicleCard({ vehicle }) {
  const formattedPrice = `₹${vehicle.price.toLocaleString("en-IN")}`;

  return (
    <article className="group w-full overflow-hidden rounded-md border border-gray-200 bg-white transition duration-200 hover:-translate-y-1 hover:shadow-md">

      {/* IMAGE */}
      <Link to={`/vehicles/${vehicle.id}`}>
        <div className="h-24 overflow-hidden bg-gray-100">
          <img
            src={vehicle.image}
            alt={vehicle.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
      </Link>

      {/* CONTENT */}
      <div className="px-2 py-2">

        {/* Rating */}
        <div className="flex items-center gap-1">
          <span className="text-[9px] text-yellow-500">
            ★
          </span>

          <span className="text-[9px] font-medium text-gray-700">
            {vehicle.rating}
          </span>
        </div>

        {/* Name */}
        <Link
          to={`/vehicles/${vehicle.id}`}
          className="mt-0.5 block truncate text-[15px] font-semibold text-gray-900 hover:text-gray-600"
        >
          {vehicle.name}
        </Link>

        {/* Range + Charging */}
        <div className="mt-1 flex items-center gap-1 truncate text-[8px] text-gray-500">
          <span>{vehicle.range} km</span>

          <span>•</span>

          <span>{vehicle.charging || "Fast Charge"}</span>
        </div>

        {/* Price */}
        <p className="mt-1 text-[15px] font-bold text-gray-900">
          {formattedPrice}
        </p>

      </div>
    </article>
  );
}

export default VehicleCard;