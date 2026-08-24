import { useState } from "react";

function VehicleGallery({vehicle}){
    const [selectedImage, setSelectedImage]=useState(vehicle.image);

    const images=[vehicle.image, vehicle.image,vehicle.image,vehicle.image,vehicle.image,]

    return(
        <div className="w-full">
            {/* main image */}
            <div className="h-[300px] overflow-hidden rounded-lg bg-gray-200 sm:h-[380px]" >
                <img src={selectedImage} alt={vehicle.className} className="h-full w-full object-cover"/>
            </div>

            {/* Thumbnails */}

      <div className="mt-3 grid grid-cols-5 gap-3">

        {images.map((image, index) => {

          const isActive =
            selectedImage === image &&
            index === images.indexOf(selectedImage);

          return (
            <button
              key={index}
              type="button"
              onClick={() =>
                setSelectedImage(image)
              }
              className={`
                h-16
                overflow-hidden
                rounded-md
                border
                bg-gray-100
                ${
                  isActive
                    ? "border-gray-900"
                    : "border-gray-200"
                }
              `}
            >

              <img
                src={image}
                alt={`${vehicle.name}`}
                className="h-full w-full object-cover"
              />

            </button>
          );
        })}

      </div>
        </div>
    )
}

export default VehicleGallery;