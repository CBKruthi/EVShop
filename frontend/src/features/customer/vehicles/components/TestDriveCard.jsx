function TestDriveCard({
  vehicle,
}) {
  return (
    <div className="mt-4 rounded-lg bg-primary p-5 text-white">

      <h2 className="text-sm font-semibold">
        Book Local Test Drive
      </h2>

      <p className="mt-1 text-[9px] leading-4 text-gray-400">
        Schedule a 30-minute experience
        and see if the vehicle is right
        for you.
      </p>

      <button
        type="button"
        className="mt-4 w-full rounded-md bg-white px-4 py-3 text-[10px] font-semibold text-gray-900 transition hover:bg-gray-100"
      >
        Select Date & Slot
      </button>

    </div>
  );
}

export default TestDriveCard;