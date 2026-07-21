import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PropertyCard from "../components/PropertyCard";
import PropertyFilters from "../components/PropertyFilters";
import { properties } from "../data";

const ListingsPage = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({ city: "", status: "", type: "", minPrice: "", maxPrice: "", bhk: "" });
  const [applied, setApplied] = useState(filters);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (applied.city && p.city.toLowerCase() !== applied.city.toLowerCase()) return false;
      if (applied.status && p.status !== applied.status) return false;
      if (applied.type && p.type !== applied.type) return false;
      if (applied.bhk) {
        const bhkNum = Number(applied.bhk);
        if (bhkNum >= 5 ? p.bhk < 5 : p.bhk !== bhkNum) return false;
      }
      if (applied.minPrice && p.price < Number(applied.minPrice)) return false;
      if (applied.maxPrice && p.price > Number(applied.maxPrice)) return false;
      return true;
    });
  }, [applied]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 pt-24">
      <div className="mb-7 animate-fade-up">
        <p className="text-[#c9a84c] text-xs font-semibold uppercase tracking-widest mb-1">Explore our portfolio</p>
        <h1 className="font-display text-3xl font-bold text-white">All Properties</h1>
        <div className="gold-divider mt-3" />
      </div>

      <div className="animate-fade-up delay-100">
        <PropertyFilters filters={filters} onChange={setFilters} onApply={() => setApplied(filters)} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((p, i) => (
          <div key={p.id} className={`animate-fade-up delay-${Math.min((i + 1) * 100, 600)}`}>
            <PropertyCard property={p} onView={(id) => navigate(`/properties/${id}`)} />
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-6 text-sm text-gray-500 animate-fade-in">
          No properties found with current filters.
        </p>
      )}
    </div>
  );
};

export default ListingsPage;
