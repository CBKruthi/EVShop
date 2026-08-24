function VehicleTabs({
  activeTab,
  onChange,
}) {
  const tabs = [
    {
      id: "overview",
      label: "Overview Spec",
    },
    {
      id: "specifications",
      label: "Detailed Specs",
    },
    {
      id: "range",
      label: "Real Range Test",
    },
    {
      id: "reviews",
      label: "Reviews",
    },
    {
      id: "faqs",
      label: "FAQs",
    },
  ];

  return (
    <div className="border-y border-gray-200 bg-white">

      <div className="flex overflow-x-auto">

        {tabs.map((tab) => {

          const active =
            activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                onChange(tab.id)
              }
              className={`
                relative
                shrink-0
                px-5
                py-4
                text-[10px]
                font-medium
                ${
                  active
                    ? "text-gray-900 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-gray-900"
                    : "text-gray-400 hover:text-gray-700"
                }
              `}
            >
              {tab.label}
            </button>
          );
        })}

      </div>

    </div>
  );
}

export default VehicleTabs;