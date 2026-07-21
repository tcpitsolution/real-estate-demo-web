import React from "react";
import { getImage } from "../data";

const statusColor = {
  "For Sale": "bg-emerald-500",
  "For Rent": "bg-blue-500",
};

const PropertyCard = ({ property, onView }) => {
  const img = getImage(property.id);

  return (
    <div className="premium-card group cursor-pointer" onClick={() => onView(property.id)}>
      {/* Image */}
      <div className="relative h-48 overflow-hidden img-zoom">
        <img src={img} alt={property.title} className="w-full h-full object-cover zoom-inner" />
        {/* Status badge */}
        <span className={`absolute top-3 left-3 ${statusColor[property.status] || "bg-gray-500"} text-white text-xs font-semibold px-2.5 py-1 rounded-full`}>
          {property.status}
        </span>
        {/* Type badge */}
        <span className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full">
          {property.type}
        </span>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white text-gray-900 text-xs font-semibold px-4 py-2 rounded-full translate-y-2 group-hover:translate-y-0">
            View Details →
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <h3 className="font-semibold text-white text-sm mb-1 line-clamp-1">{property.title}</h3>
        <p className="text-xs text-gray-500 flex items-center gap-1 mb-3">
          <span>📍</span> {property.location}, {property.city}
        </p>

        {/* Price */}
        <p className="text-lg font-bold text-[#c9a84c] font-display mb-2">
          ₹{property.price.toLocaleString("en-IN")}
          {property.status === "For Rent" && <span className="text-xs text-gray-400 font-normal ml-1">/mo</span>}
        </p>

        {/* Meta */}
        {property.bhk > 0 && (
          <div className="flex gap-2 flex-wrap">
            {[`${property.bhk} BHK`, `${property.areaSqFt} sq ft`, property.furnishing].map((tag) => (
              <span key={tag} className="text-xs bg-white/5 border border-white/8 text-gray-400 px-2 py-0.5 rounded-md">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyCard;
