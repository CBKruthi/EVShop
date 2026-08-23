import { useState } from "react";

function CategoryTabs(){
    const [activeCategory, setactiveCategory] = useState("");

    const categories=[
        {
      id: "all",
      label: "All EVs",
    },
    {
      id: "cars",
      label: "Cars",
    },
    {
      id: "bikes",
      label: "Bikes",
    },
    {
      id: "luxury",
      label: "Luxury",
    },
    {
      id: "new",
      label: "New",
    },
    ];

    return(
       <section className="border-y border-gray-100 bg-white">
        <div className="mx-auto flex max-w-container gap-2 overflow-x-auto px-4 py-4 sm:px-6 lg:px-8">

        {categories.map((category) => {
          const isActive =
            activeCategory === category.id;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() =>
                setActiveCategory(category.id)
              }
              className={`
                shrink-0
                rounded-md
                border
                px-4
                py-2
                text-[10px]
                font-medium
                transition

                ${
                  isActive
                    ? "border-primary bg-primary text-white"
                    : "border-gray-200 bg-white text-gray-500 hover:border-gray-300 hover:text-gray-900"
                }
              `}
            >
              {category.label}
            </button>
          );
        })}

      </div>
       </section>
    );
}

export default CategoryTabs;