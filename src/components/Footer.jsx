import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          <div>
            <h2 className="text-2xl font-bold mb-4">
              Rent<span className="text-teal-400">Ease</span>
            </h2>

            <p className="text-slate-400 text-sm leading-7">
              Find your perfect home with RentEase.
              We make apartment searching simple,
              convenient and stress-free.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-5">Quick Links</h3>

            <ul className="space-y-3 text-slate-400 text-sm">
              <li><a href="#home" className="hover:text-teal-400">Home</a></li>
              <li><a href="#apartments" className="hover:text-teal-400">Apartments</a></li>
              <li><a href="#about" className="hover:text-teal-400">About Us</a></li>
              <li><a href="#contact" className="hover:text-teal-400">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-5">Our Services</h3>

            <ul className="space-y-3 text-slate-400 text-sm">
              <li>Apartment Search</li>
              <li>Property Listings</li>
              <li>Apartment Booking</li>
              <li>Rental Assistance</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-5">Contact Us</h3>

            <div className="space-y-4 text-slate-400 text-sm">
              <p className="flex items-center gap-3">
                <MapPin size={18} className="text-teal-400" />
                Nairobi, Kenya
              </p>

              <p className="flex items-center gap-3">
                <Mail size={18} className="text-teal-400" />
                info@rentease.com
              </p>

              <p className="flex items-center gap-3">
                <Phone size={18} className="text-teal-400" />
                +254 700 000 000
              </p>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} RentEase. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-teal-400"
          >
            Back to top <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;