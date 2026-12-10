import { useEffect } from "react";
import {
  Search,
  Wallet,
  ShieldCheck,
  CheckCircle,
  Star,
  Target,
  Eye,
  Heart,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  useEffect(() => {
    document.title = "About Us | RentEase";

    let description = document.querySelector(
      'meta[name="description"]'
    );

    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }

    description.content =
      "Learn about RentEase, our mission, vision and how we make apartment searching easier across Kenya.";
  }, []);

  const features = [
    {
      icon: Search,
      title: "Easy Discovery",
      description:
        "Browse apartments by location, size and budget to find a place that fits your life.",
    },
    {
      icon: Wallet,
      title: "Affordable Options",
      description:
        "Compare monthly rents at a glance and discover options for different budgets.",
    },
    {
      icon: ShieldCheck,
      title: "Booking Support",
      description:
        "Find the details you need and send an enquiry before making your next move.",
    },
    {
      icon: CheckCircle,
      title: "Clear Listings",
      description:
        "Explore property information and make more informed rental decisions.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Search Apartments",
      description:
        "Choose your preferred location, apartment type and monthly budget.",
    },
    {
      number: "02",
      title: "Compare Properties",
      description:
        "See rental prices and essential features in the listings.",
    },
    {
      number: "03",
      title: "View Details",
      description:
        "Take a closer look at the space and find the information that matters.",
    },
    {
      number: "04",
      title: "Make an Enquiry",
      description:
        "Contact the property team and submit your enquiry.",
    },
  ];

  const testimonials = [
    {
      initials: "AW",
      name: "Amina W.",
      location: "Nairobi renter",
      review:
        "RentEase made my apartment search so much easier. I found a beautiful place within my budget.",
    },
    {
      initials: "BK",
      name: "Brian K.",
      location: "Mombasa renter",
      review:
        "I could compare different apartments and prices without having to visit every location.",
    },
    {
      initials: "NO",
      name: "Naomi O.",
      location: "Kisumu renter",
      review:
        "The website made it easy to explore properties and find a home that suited my needs.",
    },
  ];

  return (
    <>
      {/* Header */}
      <Navbar />

      <main className="w-full overflow-hidden bg-slate-50">

        {/* About Hero */}
        <section className="bg-teal-800 px-4 py-16 text-center text-white sm:px-6 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-200">
            Get to know us
          </p>

          <h1 className="mt-5 text-3xl font-bold sm:text-4xl md:text-5xl">
            About RentEase
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-teal-100 sm:text-base">
            We make finding your next home easier by helping you
            discover apartments that match your lifestyle and budget.
          </p>
        </section>

        {/* Who We Are */}
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Who We Are
            </h2>

            <p className="mt-6 leading-7 text-slate-600">
              RentEase is an apartment rental platform designed
              to make finding a home simple and convenient.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              We provide users with a platform where they can
              explore apartment listings, compare rental prices,
              check property details and find accommodation
              that suits their needs.
            </p>
          </div>

          <div className="rounded-2xl bg-teal-100 p-8 text-center sm:p-12">
            <Heart size={55} className="mx-auto text-teal-800" />

            <h3 className="mt-5 text-2xl font-bold text-slate-900 sm:text-3xl">
              RentEase
            </h3>

            <p className="mt-3 text-slate-600">
              Find a place to call home.
            </p>
          </div>
        </section>

        {/* Mission and Vision */}
        <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Our Mission and Vision
              </h2>

              <p className="mt-4 text-sm text-slate-500 sm:text-base">
                What drives us to make apartment searching better.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 p-6 sm:p-8">
                <Target size={40} className="text-teal-700" />

                <h3 className="mt-5 text-xl font-bold">
                  Our Mission
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  To simplify apartment searching by connecting
                  people with suitable rental properties through
                  an accessible and user-friendly platform.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-6 sm:p-8">
                <Eye size={40} className="text-teal-700" />

                <h3 className="mt-5 text-xl font-bold">
                  Our Vision
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  To become a trusted apartment discovery platform
                  that makes finding a suitable home easier for
                  people across Kenya.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* RentEase Difference */}
        <section className="px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
                The RentEase Difference
              </p>

              <h2 className="mt-4 text-2xl font-bold sm:text-3xl md:text-4xl">
                A Better Way to Find Home
              </h2>

              <p className="mt-5 leading-relaxed text-slate-500">
                Everything you need to make your next move feel
                simpler and more confident.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-slate-100 bg-white p-6 transition hover:shadow-lg sm:p-8"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-teal-50">
                      <Icon size={27} className="text-teal-800" />
                    </div>

                    <h3 className="mt-6 text-lg font-semibold sm:text-xl">
                      {feature.title}
                    </h3>

                    <p className="mt-4 leading-relaxed text-slate-500">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-white px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center sm:mb-16">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
                Simple From the Start
              </p>

              <h2 className="mt-4 text-2xl font-bold sm:text-3xl md:text-4xl">
                How It Works
              </h2>

              <p className="mt-5 text-sm text-slate-500 sm:text-base">
                From first search to finding your favourite home.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div key={step.number}>
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-800 text-xl font-bold text-white">
                    {step.number}
                  </div>

                  <h3 className="mt-6 text-lg font-semibold sm:text-xl">
                    {step.title}
                  </h3>

                  <p className="mt-4 leading-relaxed text-slate-500">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center sm:mb-16">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
                From Our Community
              </p>

              <h2 className="mt-4 text-2xl font-bold sm:text-3xl md:text-4xl">
                What Renters Are Saying
              </h2>

              <p className="mt-5 text-sm text-slate-500 sm:text-base">
                A glimpse of the home-finding experiences we're working towards.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {testimonials.map((item) => (
                <div
                  key={item.initials}
                  className="rounded-2xl border border-slate-100 bg-white p-6 sm:p-8"
                >
                  <div className="mb-6 flex gap-1 text-amber-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={17} fill="currentColor" />
                    ))}
                  </div>

                  <p className="leading-relaxed text-slate-600">
                    "{item.review}"
                  </p>

                  <div className="mt-8 flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-100 font-bold text-teal-800">
                      {item.initials}
                    </div>

                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-slate-500">
                        {item.location}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default About;