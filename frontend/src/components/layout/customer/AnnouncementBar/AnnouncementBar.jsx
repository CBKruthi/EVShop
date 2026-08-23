function AnnouncementBar() {
  return (
    <div className="h-9 bg-primary text-white">
      <div className="mx-auto flex h-full max-w-container items-center justify-between px-4 text-[10px] sm:px-6 lg:px-8">

        {/* Left */}

        <div className="hidden md:block">
          Summer EV Fest — Exclusive Offers
        </div>

        {/* Center */}

        <div className="mx-auto font-medium">
          100% Electric. 100% Future.
        </div>

        {/* Right */}

        <div className="hidden items-center gap-5 lg:flex">
          <span>
            Easy Returns - 30-day return policy
          </span>

          <span>
            Need Help? Call 1800-123-456
          </span>
        </div>

      </div>
    </div>
  );
}

export default AnnouncementBar;