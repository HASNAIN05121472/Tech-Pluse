import { Link } from "react-router-dom";

const CtaBanner = () => {
  return (
    <section className="bg-indigo-700 text-white py-12 px-4 text-center mt-auto">
      <h2 className="text-2xl font-bold mb-3">Ready to start your next project?</h2>
      <p className="text-indigo-200 mb-6 text-sm">
        Join thousands of developers building cleaner interfaces.
      </p>
      <Link
        to="/register"
        className="inline-block px-6 py-2.5 bg-white text-indigo-700 rounded-lg font-semibold hover:bg-indigo-50 transition"
      >
        Create Free Account
      </Link>
    </section>
  );
};

export default CtaBanner;
