import { MapPin, BedDouble, Bath, ArrowRight } from "lucide-react";

function PropertyCard({ property }) {
  return (
    <article className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition duration-300">

      <div className="relative">
        <img
          src={property.image}
          alt={property.name}
          className="w-full h-64 object-cover"
          loading="lazy"
        />

        <span className="absolute top-4 left-4 bg-white text-slate-800 text-sm font-semibold px-4 py-2 rounded-lg">
          {property.label}
        </span>
      </div>

      <div className="p-6">

        <p className="flex items-center gap-2 text-slate-500 text-sm">
          <MapPin size={17} className="text-teal-700" />
          {property.location}
        </p>

        <h3 className="text-xl font-semibold mt-4 text-slate-900">
          {property.name}
        </h3>

        <p className="text-2xl font-bold text-teal-800 mt-4">
          KSh {property.price.toLocaleString("en-KE")}
          <span className="text-sm font-normal text-slate-500">
            {" "}/ month
          </span>
        </p>

        <div className="flex items-center justify-between border-t border-slate-100 mt-6 pt-5">

          <div className="flex gap-5 text-sm text-slate-600">
            <span className="flex items-center gap-2">
              <BedDouble size={18} />
              {property.bedrooms} {property.bedrooms === 1 ? "Bed" : "Beds"}
            </span>

            <span className="flex items-center gap-2">
              <Bath size={18} />
              {property.bathrooms} Bath
            </span>
          </div>

          <a
            href="#contact"
            className="text-teal-800 font-semibold text-sm flex items-center gap-1 hover:underline"
          >
            View Details <ArrowRight size={16} />
          </a>

        </div>
      </div>
    </article>
  );
}

export default PropertyCard;