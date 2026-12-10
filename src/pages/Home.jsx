import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  Search,
  ShieldCheck,
  Wallet,
  Headphones,
  ArrowRight,
  MapPin,
  CheckCircle,
  Home as HomeIcon,
  KeyRound,
  BedDouble,
  Bath,
} from "lucide-react";

import SearchBar from "../components/SearchBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import properties from "../data/properties";

function Home() {
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    location: "",
    type: "",
    maxPrice: "",
  });

  useEffect(() => {
    document.title = "RentEase | Find Your Dream Home";

    let description = document.querySelector(
      'meta[name="description"]'
    );

    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }

    description.content =
      "Find apartments across Kenya with RentEase. Explore properties, compare rental prices and discover your next home.";
  }, []);

  const handleSearch = () => {
    navigate("/apartments", {
      state: { filters },
    });
  };

  // Kenyan cities
  const locations = [
    {
      name: "Nairobi",
      description: "Explore apartments in Kenya's capital.",
      image:
        "https://d3hne3c382ip58.cloudfront.net/files/uploads/bookmundi/resized/cms/the-nairobi-cityscape-captured-from-afar-1704439376-735X412.jpg",
    },
    {
      name: "Mombasa",
      description: "Discover coastal city living.",
      image:
        "https://media.cntravellerme.com/photos/65b20da4cf15381770c47dc7/16:9/w_1280,c_limit/GettyImages-1204820904.jpg",
    },
    {
      name: "Kisumu",
      description: "Find a home near Lake Victoria.",
      image:
        "https://www.idealworkplacesolutions.org/public/storage/city/XCj3yOGFosIgeedy6Zi5eT3E4vxu9nXihWAaWQmY.jpg",
    },
    {
      name: "Nakuru",
      description: "Explore homes in Nakuru city.",
      image:
        "https://hakunamatatakenya.com/wp-content/uploads/2025/03/Nakuru-Town-and-Local-Markets.jpg",
    },
  ];

  const benefits = [
    {
      icon: <Search size={28} />,
      title: "Easy Property Search",
      description:
        "Find apartments by location, property type and rental budget.",
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Clear Property Information",
      description:
        "Explore property details to help you make informed decisions.",
    },
    {
      icon: <Wallet size={28} />,
      title: "Compare Rental Prices",
      description:
        "Compare available options and find a property within your budget.",
    },
    {
      icon: <Headphones size={28} />,
      title: "Enquiry Support",
      description:
        "Get in touch and make enquiries about properties you are interested in.",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: <Search size={26} />,
      title: "Search",
      description:
        "Enter your preferred location, property type and budget.",
    },
    {
      number: "02",
      icon: <HomeIcon size={26} />,
      title: "Explore",
      description:
        "Browse available apartments and compare their details.",
    },
    {
      number: "03",
      icon: <KeyRound size={26} />,
      title: "Make an Enquiry",
      description:
        "Contact us about a property that interests you.",
    },
    {
      number: "04",
      icon: <CheckCircle size={26} />,
      title: "Find Your Home",
      description:
        "Take the next step towards finding your ideal home.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="w-full overflow-hidden">

        {/* HERO SECTION */}
        <section
          className="relative flex min-h-[570px] items-center bg-cover bg-center sm:min-h-[620px] lg:min-h-[680px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800')",
          }}
        >
          <div className="absolute inset-0 bg-slate-950/65"></div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <p className="mb-5 text-sm font-bold uppercase tracking-[3px] text-teal-300">
                Welcome to RentEase
              </p>

              <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                Where We Make Your Dream of Having a Home a Reality.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Discover beautiful apartments across Kenya, explore
                your options, compare prices, and find a place you
                can proudly call home.
              </p>
            </div>

            <div className="mt-9">
              <SearchBar
                filters={filters}
                setFilters={setFilters}
                onSearch={handleSearch}
              />
            </div>

            <Link
              to="/apartments"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-8 py-4 font-semibold text-white transition hover:bg-teal-800 sm:w-auto"
            >
              Explore Apartments
              <ArrowRight size={19} />
            </Link>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
            <div>
              <p className="mb-3 font-bold uppercase tracking-widest text-teal-700">
                About RentEase
              </p>

              <h2 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                Finding Your Next Home Should Be Simple.
              </h2>

              <p className="mt-5 leading-7 text-slate-600">
                RentEase is designed to make apartment hunting easier.
                Whether you are looking for a cosy apartment, a family
                home or a modern living space, our platform helps you
                explore your options in one place.
              </p>

              <p className="mt-4 leading-7 text-slate-600">
                Browse properties, compare important details and
                discover places that suit your lifestyle and budget.
              </p>

              <Link
                to="/about"
                className="mt-7 inline-flex items-center gap-2 font-semibold text-teal-700 hover:text-teal-900"
              >
                Learn More About Us
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000"
                alt="Modern apartment interior"
                className="h-[300px] w-full object-cover sm:h-[400px]"
              />
            </div>
          </div>
        </section>

        {/* FEATURED APARTMENTS */}
        <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 font-bold uppercase tracking-widest text-teal-700">
                  Featured Properties
                </p>

                <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                  Explore Our Apartments
                </h2>

                <p className="mt-3 text-slate-600">
                  Discover available properties across Kenya.
                </p>
              </div>

              <Link
                to="/apartments"
                className="inline-flex items-center gap-2 font-semibold text-teal-700 hover:text-teal-900"
              >
                View All Properties
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {properties.map((property) => (
                <article
                  key={property.id}
                  className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />

                    <span className="absolute left-4 top-4 rounded-md bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white">
                      {property.label}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="mb-2 flex items-center gap-1 text-sm text-slate-500">
                      <MapPin size={15} />
                      {property.location}
                    </p>

                    <h3 className="text-xl font-bold text-slate-900">
                      {property.name}
                    </h3>

                    <p className="mt-3 text-xl font-bold text-teal-700">
                      KSh {property.price.toLocaleString()}
                      <span className="text-sm font-normal text-slate-500">
                        {" "}/ month
                      </span>
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4 text-sm text-slate-600">
                      <span className="flex items-center gap-2">
                        <BedDouble size={17} />
                        {property.bedrooms} Bedrooms
                      </span>

                      <span className="flex items-center gap-2">
                        <Bath size={17} />
                        {property.bathrooms} Bathrooms
                      </span>
                    </div>

                    <Link
                      to="/apartments"
                      className="mt-5 block rounded-lg border border-teal-700 py-3 text-center font-semibold text-teal-700 transition hover:bg-teal-700 hover:text-white"
                    >
                      View Property
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BROWSE BY LOCATION */}
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 font-bold uppercase tracking-widest text-teal-700">
                  Explore Locations
                </p>

                <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                  Find Homes Across Kenya
                </h2>

                <p className="mt-3 text-slate-600">
                  Explore popular cities and discover your preferred location.
                </p>
              </div>

              <Link
                to="/apartments"
                className="inline-flex items-center gap-2 font-semibold text-teal-700 hover:text-teal-900"
              >
                View Apartments
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {locations.map((location) => (
                <Link
                  to="/apartments"
                  state={{
                    filters: {
                      location: location.name,
                      type: "",
                      maxPrice: "",
                    },
                  }}
                  key={location.name}
                  className="group overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={location.image}
                      alt={`${location.name}, Kenya`}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-black/20"></div>

                    <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
                      <MapPin size={18} />
                      <h3 className="text-xl font-bold">
                        {location.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-sm text-slate-600">
                      {location.description}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-700">
                      Explore Location
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <p className="mb-3 font-bold uppercase tracking-widest text-teal-700">
                Why RentEase?
              </p>

              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                A Better Way to Find Your Home
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                We make it easier to explore properties and choose
                a home that matches your needs.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-xl border border-slate-100 bg-white p-7 transition hover:border-teal-200 hover:shadow-md"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-teal-100 text-teal-800">
                    {benefit.icon}
                  </div>

                  <h3 className="mb-3 text-lg font-bold text-slate-900">
                    {benefit.title}
                  </h3>

                  <p className="text-sm leading-6 text-slate-600">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <p className="mb-3 font-bold uppercase tracking-widest text-teal-700">
                Simple Process
              </p>

              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                How RentEase Works
              </h2>

              <p className="mt-4 text-slate-600">
                Four simple steps to help you find your next home.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div key={step.number} className="text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-teal-700 text-white">
                    {step.icon}
                  </div>

                  <p className="mb-2 text-sm font-bold tracking-widest text-teal-700">
                    STEP {step.number}
                  </p>

                  <h3 className="mb-3 text-xl font-bold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-6 text-slate-600">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROPERTY CALL TO ACTION */}
        <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-2xl bg-slate-900 md:grid-cols-2">
            <div className="px-6 py-10 sm:px-10 lg:px-12">
              <p className="mb-4 font-bold uppercase tracking-widest text-teal-300">
                Your Next Home Awaits
              </p>

              <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
                Explore Apartments That Match Your Lifestyle.
              </h2>

              <p className="mt-5 leading-7 text-slate-300">
                From modern city apartments to comfortable family
                homes, explore available listings and find a place
                that feels right.
              </p>

              <Link
                to="/apartments"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-teal-700 px-7 py-3 font-semibold text-white transition hover:bg-teal-800"
              >
                Browse All Apartments
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="min-h-[280px]">
              <img
                src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000"
                alt="Beautiful modern home interior"
                loading="lazy"
                className="h-full min-h-[280px] w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="bg-teal-800 px-4 py-16 text-center sm:px-6 lg:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Ready to Find Your New Home?
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-teal-50">
              Start exploring apartments today. Your next home could
              be just a few clicks away.
            </p>

            <Link
              to="/apartments"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-8 py-4 font-bold text-teal-800 transition hover:bg-slate-100"
            >
              Start Exploring
              <ArrowRight size={19} />
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Home;