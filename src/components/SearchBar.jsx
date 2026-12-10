import { Search } from "lucide-react";

function SearchBar({ filters, setFilters, onSearch }) {
  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
      className="bg-white rounded-xl shadow-xl p-4 grid grid-cols-1 md:grid-cols-4 gap-4"
    >
      <div className="border-b md:border-b-0 md:border-r border-slate-200 px-3 py-2">
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Location
        </label>

        <select
          name="location"
          value={filters.location}
          onChange={handleChange}
          className="w-full bg-transparent text-slate-500 outline-none"
        >
          <option value="">All locations</option>
          <option value="Nairobi">Nairobi</option>
          <option value="Mombasa">Mombasa</option>
          <option value="Kisumu">Kisumu</option>
          <option value="Nakuru">Nakuru</option>
        </select>
      </div>

      <div className="border-b md:border-b-0 md:border-r border-slate-200 px-3 py-2">
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Apartment type
        </label>

        <select
          name="type"
          value={filters.type}
          onChange={handleChange}
          className="w-full bg-transparent text-slate-500 outline-none"
        >
          <option value="">Any type</option>
          <option value="Apartment">Apartment</option>
          <option value="Studio">Studio</option>
        </select>
      </div>

      <div className="px-3 py-2">
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Price range
        </label>

        <select
          name="maxPrice"
          value={filters.maxPrice}
          onChange={handleChange}
          className="w-full bg-transparent text-slate-500 outline-none"
        >
          <option value="">Any price</option>
          <option value="30000">Below KSh 30,000</option>
          <option value="50000">Below KSh 50,000</option>
          <option value="80000">Below KSh 80,000</option>
          <option value="120000">Below KSh 120,000</option>
        </select>
      </div>

      <button
        type="submit"
        className="bg-teal-800 text-white rounded-lg px-5 py-4 flex items-center justify-center gap-3 hover:bg-teal-900 transition"
      >
        <Search size={20} />
        Search Apartments
      </button>
    </form>
  );
}

export default SearchBar;