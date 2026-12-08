import { Link } from "react-router-dom";

const Pricing = () => {
  return (
    <section className="py-16 max-w-7xl mx-auto px-4" aria-labelledby="pricing-heading">
      <h2 id="pricing-heading" className="text-3xl font-bold text-center text-gray-900 mb-12">
        Flexible Plans
      </h2>
      <div className="grid md:grid-cols-2 max-w-3xl mx-auto gap-8">
        <article className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-800">Starter</h3>
            <div className="text-3xl font-extrabold my-4">
              $0 <span className="text-sm font-normal text-gray-500">/mo</span>
            </div>
            <ul className="text-sm text-gray-600 space-y-2 mb-6">
              <li>✓ Up to 5 projects</li>
              <li>✓ Community support</li>
            </ul>
          </div>
          <Link
            to="/register"
            className="w-full py-2 bg-gray-100 text-gray-800 text-center rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Get Starter
          </Link>
        </article>

        <article className="bg-indigo-600 text-white rounded-xl p-6 flex flex-col justify-between shadow-lg">
          <div>
            <h3 className="text-lg font-bold">Pro Developer</h3>
            <div className="text-3xl font-extrabold my-4">
              $29 <span className="text-sm font-normal text-indigo-200">/mo</span>
            </div>
            <ul className="text-sm text-indigo-100 space-y-2 mb-6">
              <li>✓ Unlimited projects</li>
              <li>✓ Priority support</li>
              <li>✓ Custom UI Kit access</li>
            </ul>
          </div>
          <Link
            to="/register"
            className="w-full py-2 bg-white text-indigo-600 text-center rounded-lg font-semibold hover:bg-indigo-50 transition"
          >
            Upgrade Now
          </Link>
        </article>
      </div>
    </section>
  );
};

export default Pricing;
