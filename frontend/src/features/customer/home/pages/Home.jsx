import Hero from "../components/Hero";
import CategoryTabs from "../components/CategoryTabs";
import VehicleSection from "../components/VehicleSection";

import {vehicles,} from "../../../customer/vehicles/data/Vehicles";

function Home() {
  const cars = vehicles.filter(
    (vehicle) => vehicle.type === "car"
  );

  const bikes = vehicles.filter(
    (vehicle) => vehicle.type === "bike"
  );

  return (
    <>
      <Hero />

      <CategoryTabs />


      <VehicleSection
        title="Top EV Cars"
        subtitle="Explore India's most popular electric cars"
        vehicles={cars}
        viewAllLink="/cars"
      />


      <VehicleSection
        title="Featured EV Bikes"
        subtitle="Discover the latest electric two-wheelers"
        vehicles={bikes}
        viewAllLink="/bikes"
      />

    </>
  );
}

export default Home;