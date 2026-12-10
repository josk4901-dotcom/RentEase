import { useEffect } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  useEffect(() => {
    document.title = "Contact Us | RentEase";
  }, []);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h1 className="mb-3 text-center text-4xl font-bold">
            Contact Us
          </h1>

          <p className="mb-12 text-center text-gray-600">
            Have questions about finding your next home? Get in touch with us.
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-xl bg-white p-8 shadow">
              <h2 className="mb-6 text-2xl font-semibold">
                Get in Touch
              </h2>

              <div className="space-y-6">
                <p className="flex items-center gap-3">
                  <Mail className="text-blue-600" />
                  info@rentease.co.ke
                </p>

                <p className="flex items-center gap-3">
                  <Phone className="text-blue-600" />
                  +254 700 000 000
                </p>

                <p className="flex items-center gap-3">
                  <MapPin className="text-blue-600" />
                  Nairobi, Kenya
                </p>
              </div>
            </div>

            <form
              className="rounded-xl bg-white p-8 shadow"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for contacting RentEase!");
                e.target.reset();
              }}
            >
              <h2 className="mb-6 text-2xl font-semibold">
                Send Us a Message
              </h2>

              <input
                type="text"
                placeholder="Your Name"
                required
                className="mb-4 w-full rounded-lg border p-3"
              />

              <input
                type="email"
                placeholder="Your Email"
                required
                className="mb-4 w-full rounded-lg border p-3"
              />

              <textarea
                placeholder="Your Message"
                required
                rows="5"
                className="mb-4 w-full rounded-lg border p-3"
              />

              <button
                type="submit"
                className="w-full rounded-lg bg-black py-3 text-white hover:bg-gray-800"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Contact;