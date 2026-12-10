import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PropertyCard from "../components/PropertyCard";
import properties from "../data/properties";

function Apartments() {
  const [location, setLocation] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);

  const propertyTypes = [
    ...new Set(properties.map((property) => property.type)),
  ];

  const filteredProperties = properties.filter((property) => {
    const propertyPrice = Number(
      String(property.price).replace(/[^\d]/g, "")
    );

    const matchesLocation = String(property.location)
      .toLowerCase()
      .includes(location.toLowerCase());

    const matchesType =
      selectedType === "" || property.type === selectedType;

    const matchesBedrooms =
      bedrooms === "" ||
      Number(property.bedrooms) === Number(bedrooms);

    const matchesMinPrice =
      minPrice === "" || propertyPrice >= Number(minPrice);

    const matchesMaxPrice =
      maxPrice === "" || propertyPrice <= Number(maxPrice);

    return (
      matchesLocation &&
      matchesType &&
      matchesBedrooms &&
      matchesMinPrice &&
      matchesMaxPrice
    );
  });

  const displayedProperties = filteredProperties.slice(
    0,
    visibleCount
  );

  function clearFilters() {
    setLocation("");
    setSelectedType("");
    setBedrooms("");
    setMinPrice("");
    setMaxPrice("");
    setVisibleCount(6);
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-12">
        <div className="mx-auto max-w-7xl">

          {/* Page Heading */}
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Find Your Perfect Apartment
            </h1>

            <p className="mt-3 text-slate-600">
              Discover apartments that match your lifestyle and budget.
            </p>
          </div>

          {/* Apartment Filters */}
          <div className="mb-10 rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-semibold text-slate-900">
              Find Apartments
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">

              {/* Location Filter */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Location
                </label>

                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter location"
                  className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-teal-600"
                />
              </div>

              {/* Property Type Filter */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Property Type
                </label>

                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-teal-600"
                >
                  <option value="">All Types</option>

                  {propertyTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Bedrooms Filter */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Bedrooms
                </label>

                <select
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-teal-600"
                >
                  <option value="">Any Bedrooms</option>
                  <option value="0">Bedsitter</option>
                  <option value="1">1 Bedroom</option>
                  <option value="2">2 Bedrooms</option>
                  <option value="3">3 Bedrooms</option>
                  <option value="4">4 Bedrooms</option>
                </select>
              </div>

              {/* Minimum Price */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Min Price (KSh)
                </label>

                <input
                  type="number"
                  min="0"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="Minimum"
                  className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-teal-600"
                />
              </div>

              {/* Maximum Price */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Max Price (KSh)
                </label>

                <input
                  type="number"
                  min="0"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Maximum"
                  className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-teal-600"
                />
              </div>

            </div>

            {/* Clear Filters */}
            <button
              onClick={clearFilters}
              className="mt-5 rounded-lg border border-teal-600 px-5 py-2 text-teal-700 transition hover:bg-teal-600 hover:text-white"
            >
              Clear Filters
            </button>
          </div>

          {/* Apartment Results */}
          <div className="mb-6">
            <p className="text-sm text-slate-600">
              Showing {displayedProperties.length} of{" "}
              {filteredProperties.length} apartments
            </p>
          </div>

          {/* Apartment Cards */}
          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {displayedProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-white py-16 text-center">
              <h2 className="text-xl font-semibold text-slate-900">
                No apartments found
              </h2>

              <p className="mt-2 text-slate-600">
                Try changing your filters to find more apartments.
              </p>

              <button
                onClick={clearFilters}
                className="mt-5 rounded-lg bg-teal-600 px-5 py-2 text-white hover:bg-teal-700"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Load More Apartments */}
          {visibleCount < filteredProperties.length && (
            <div className="mt-10 text-center">
              <button
                onClick={() =>
                  setVisibleCount((current) => current + 3)
                }
                className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:border-teal-600 hover:text-teal-600"
              >
                Load More Apartments ↓
              </button>
            </div>
          )}

        </div>
      </main>

      {/* Footer stays after apartment listings */}
      <Footer />
    </>
  );
}

export default Apartments;