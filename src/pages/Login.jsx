import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    document.title = "Login | RentEase";
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login form submitted. Authentication is not yet connected.");
  };

  return (
    <>
      <Navbar />

      <main className="flex min-h-[75vh] items-center justify-center bg-gray-50 px-4 py-12">
        <div className="w-full max-w-md rounded-xl bg-white p-6 shadow sm:p-8">
          <h1 className="mb-2 text-center text-3xl font-bold">
            Welcome Back
          </h1>

          <p className="mb-8 text-center text-gray-600">
            Login to your RentEase account
          </p>

          <form onSubmit={handleLogin}>
            <label className="mb-2 block font-medium">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="mb-5 w-full rounded-lg border p-3 outline-none focus:border-teal-700"
            />

            <label className="mb-2 block font-medium">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="mb-6 w-full rounded-lg border p-3 outline-none focus:border-teal-700"
            />

            <button
              type="submit"
              className="w-full rounded-lg bg-black py-3 text-white transition hover:bg-gray-800"
            >
              Login
            </button>
          </form>

          <p className="mt-6 text-center text-gray-600">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-teal-700 hover:underline"
            >
              Register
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

export default Login;