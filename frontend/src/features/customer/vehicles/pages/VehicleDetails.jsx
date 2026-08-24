import {
  useState,
} from "react";

import {
  useParams,
} from "react-router-dom";

import Container from "../../../../components/common/Container/Container";

import VehicleGallery from "../components/VehicleGallery";
import VehicleOverview from "../components/VehicleOverview";
import VehicleTabs from "../components/VehicleTabs";
import SpecificationsTable from "../components/SpecificationsTable";
import SafetyFeatures from "../components/SafetyFeatures";
import TestDriveCard from "../components/TestDriveCard";

import { vehicles } from "../data/Vehicles";

function VehicleDetails() {
  const { id } = useParams();

  const vehicle = vehicles.find(
    (item) =>
      item.id === Number(id)
  );

  const [activeTab, setActiveTab] =
    useState("overview");


  /* Vehicle not found */

  if (!vehicle) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">

        <div className="text-center">

          <h1 className="text-xl font-bold">
            Vehicle Not Found
          </h1>

          <p className="mt-2 text-xs text-gray-400">
            The vehicle you're looking for
            doesn't exist.
          </p>

        </div>

      </div>
    );
  }


  return (
    <div className="bg-gray-50">

      {/* =========================
          BREADCRUMB
      ========================= */}

      <div className="border-b border-gray-100 bg-white">

        <Container>

          <div className="flex h-10 items-center gap-2 text-[9px] text-gray-400">

            <span>Home</span>

            <span>/</span>

            <span>
              {vehicle.type === "bike"
                ? "Electric Bikes"
                : "Electric Cars"}
            </span>

            <span>/</span>

            <span className="text-gray-700">
              {vehicle.name}
            </span>

          </div>

        </Container>

      </div>


      {/* =========================
          OVERVIEW
      ========================= */}

      <section className="bg-white">

        <Container>

          <div className="grid gap-10 py-10 lg:grid-cols-2">

            <VehicleGallery
              vehicle={vehicle}
            />

            <VehicleOverview
              vehicle={vehicle}
            />

          </div>

        </Container>

      </section>


      {/* =========================
          TABS
      ========================= */}

      <VehicleTabs
        activeTab={activeTab}
        onChange={setActiveTab}
      />


      {/* =========================
          DETAILS
      ========================= */}

      <section className="bg-gray-50 py-8">

        <Container>

          {activeTab === "overview" && (

            <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">

              <SpecificationsTable
                vehicle={vehicle}
              />

              <div>

                <SafetyFeatures
                  vehicle={vehicle}
                />

                <TestDriveCard
                  vehicle={vehicle}
                />

              </div>

            </div>

          )}


          {activeTab ===
            "specifications" && (

            <SpecificationsTable
              vehicle={vehicle}
            />

          )}


          {activeTab === "range" && (

            <div className="rounded-lg border border-gray-200 bg-white p-8">

              <h2 className="text-lg font-bold">
                Real Range Test
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Real-world range information
                will be displayed here.
              </p>

            </div>

          )}


          {activeTab === "reviews" && (

            <div className="rounded-lg border border-gray-200 bg-white p-8">

              <h2 className="text-lg font-bold">
                Customer Reviews
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Customer reviews will be
                displayed here.
              </p>

            </div>

          )}


          {activeTab === "faqs" && (

            <div className="rounded-lg border border-gray-200 bg-white p-8">

              <h2 className="text-lg font-bold">
                Frequently Asked Questions
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Frequently asked questions
                will be displayed here.
              </p>

            </div>

          )}

        </Container>

      </section>

    </div>
  );
}

export default VehicleDetails;