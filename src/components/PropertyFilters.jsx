import React from "react";

const PropertyFilters = ({ filters, onChange, onApply }) => {
  const handleChange = (e) => {
    onChange({ ...filters, [e.target.name]: e.target.value });
  };

  const inputCls = "border border-white/8 px-3 py-1.5 text-sm rounded-lg focus:outline-none focus:border-[#c9a84c] text-gray-200 placeholder-gray-500" ;
  const selectStyle = { background: "#1e2535", color: "#e8e6e1" };

  return (
    <div className="flex flex-wrap gap-3 mb-5 p-4 rounded-xl border border-white/8" style={{ background: "#161b27" }}>
      <input
        type="text"
        name="city"
        placeholder="City"
        value={filters.city}
        onChange={handleChange}
        className={inputCls}
        style={{ background: "#1e2535" }}
      />

      <select name="status" value={filters.status} onChange={handleChange} className={inputCls} style={selectStyle}>
        <option value="" style={selectStyle}>Status</option>
        <option value="For Sale" style={selectStyle}>For Sale</option>
        <option value="For Rent" style={selectStyle}>For Rent</option>
      </select>

      <select name="type" value={filters.type} onChange={handleChange} className={inputCls} style={selectStyle}>
        <option value="" style={selectStyle}>Property Type</option>
        <option value="Apartment" style={selectStyle}>Apartment</option>
        <option value="House" style={selectStyle}>House</option>
        <option value="Bungalow" style={selectStyle}>Bungalow</option>
        <option value="Villa" style={selectStyle}>Villa</option>
        <option value="Plot" style={selectStyle}>Plot</option>
      </select>

      <select name="bhk" value={filters.bhk} onChange={handleChange} className={inputCls} style={selectStyle}>
        <option value="" style={selectStyle}>BHK</option>
        <option value="1" style={selectStyle}>1 BHK</option>
        <option value="2" style={selectStyle}>2 BHK</option>
        <option value="3" style={selectStyle}>3 BHK</option>
        <option value="4" style={selectStyle}>4 BHK</option>
        <option value="5" style={selectStyle}>5+ BHK</option>
      </select>

      <input
        type="number"
        name="minPrice"
        placeholder="Min price"
        value={filters.minPrice}
        onChange={handleChange}
        min="0"
        className={`${inputCls} w-28`}
        style={{ background: "#1e2535" }}
      />
      <input
        type="number"
        name="maxPrice"
        placeholder="Max price"
        value={filters.maxPrice}
        onChange={handleChange}
        min="0"
        className={`${inputCls} w-28`}
        style={{ background: "#1e2535" }}
      />

      <button
        onClick={onApply}
        className="ml-auto btn-gold px-5 py-1.5 rounded-lg text-sm font-semibold"
      >
        Apply Filters
      </button>
    </div>
  );
};

export default PropertyFilters;
