import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    document.title = "Register | RentEase";
  }, []);

  const handleRegister = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    alert("Registration form submitted. Account creation is not yet connected.");
  };

  return (
    <>
      <Navbar />

      <main className="flex min-h-[75vh] items-center justify-center bg-gray-50 px-4 py-10">
        <div className="w-full max-w-md rounded-xl bg-white p-6 shadow sm:p-8">
          <h1 className="mb-2 text-center text-3xl font-bold">
            Create Account
          </h1>

          <p className="mb-8 text-center text-gray-600">
            Join RentEase and find your next home.
          </p>

          <form onSubmit={handleRegister}>
            <label className="mb-2 block font-medium">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
              className="mb-4 w-full rounded-lg border p-3 outline-none focus:border-teal-700"
            />

            <label className="mb-2 block font-medium">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="mb-4 w-full rounded-lg border p-3 outline-none focus:border-teal-700"
            />

            <label className="mb-2 block font-medium">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              minLength={6}
              required
              className="mb-4 w-full rounded-lg border p-3 outline-none focus:border-teal-700"
            />

            <label className="mb-2 block font-medium">
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              minLength={6}
              required
              className="mb-6 w-full rounded-lg border p-3 outline-none focus:border-teal-700"
            />

            <button
              type="submit"
              className="w-full rounded-lg bg-black py-3 text-white transition hover:bg-gray-800"
            >
              Create Account
            </button>
          </form>

          <p className="mt-6 text-center text-gray-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-teal-700 hover:underline"
            >
              Login
            </Link>
          </p>

          <Link
            to="/"
            className="mt-5 block text-center text-gray-500 hover:text-black"
          >
            Back to Home
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Register;