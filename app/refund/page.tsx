import Navbar from "../../components/Navbar";
import Footer from "../components/Footer";

export default function RefundPolicy() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8">Refund Policy</h1>
        <p className="text-gray-500 mb-8 font-medium">
          Last updated: January 10, 2026
        </p>

        <section className="prose prose-slate max-w-none space-y-8 text-gray-700">
          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              1. Paid Plans
            </h2>
            <p>
              Vollio offers a <strong>Freemium</strong> plan (free) and a{" "}
              <strong>Premium</strong> subscription plan with the following
              pricing:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>
                <strong>$7 per month</strong> (monthly billing)
              </li>
              <li>
                <strong>$5 per month</strong> (billed annually)
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              2. Refund Eligibility
            </h2>
            <p>
              Refunds for Premium subscriptions are subject to the following
              conditions:
            </p>

            <div className="mt-4 space-y-4">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                <h3 className="text-xl font-semibold text-black mb-2">
                  Monthly subscriptions:
                </h3>
                <p>
                  You may request a refund{" "}
                  <strong>within 14 days of the initial payment</strong>,
                  provided that{" "}
                  <strong>
                    no substantial use of Premium features has occurred
                  </strong>
                  .
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                <h3 className="text-xl font-semibold text-black mb-2">
                  Yearly subscriptions:
                </h3>
                <p>
                  You may request a refund{" "}
                  <strong>within 14 days of the initial payment</strong>,
                  provided that{" "}
                  <strong>
                    no substantial use of Premium features has occurred
                  </strong>
                  .
                </p>
              </div>
            </div>

            <p className="mt-6">
              After the 14-day period,{" "}
              <strong>all payments are final and non-refundable</strong>,
              including renewals.
            </p>

            <blockquote className="mt-6 border-l-4 border-primary pl-4 py-2 italic bg-primary/5 rounded-r-lg">
              Substantial use includes, but is not limited to: prolonged access
              to Premium features, data generation, exports, or usage exceeding
              reasonable evaluation purposes.
            </blockquote>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              3. Freemium Users
            </h2>
            <p>
              The Freemium plan is offered at no cost. As no payment is
              required, <strong>refunds do not apply</strong> to Freemium users.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              4. How to Request a Refund
            </h2>
            <p>To request a refund, contact us at:</p>
            <p className="mt-4 font-bold text-primary text-xl">
              support@vollio.xyz
            </p>

            <div className="mt-6">
              <p className="font-semibold text-black mb-2">Please include:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Your account email address</li>
                <li>Proof of payment (invoice or transaction ID)</li>
                <li>A brief explanation of your request</li>
              </ul>
            </div>

            <p className="mt-6">
              If approved, refunds will be processed within{" "}
              <strong>7–14 business days</strong>, depending on the payment
              provider.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              5. Limitations and Exclusions
            </h2>
            <p>
              Refunds will <strong>not</strong> be issued in the following
              cases:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>
                Violation of Vollio’s <strong>Terms of Service</strong>
              </li>
              <li>Abuse, misuse, or fraudulent activity</li>
              <li>Requests made after the 14-day eligibility period</li>
              <li>
                Promotional credits, discounts, or free trials (non-refundable)
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              6. Policy Changes
            </h2>
            <p>
              We reserve the right to update this Refund Policy at any time.
            </p>
            <p className="mt-4">
              <strong>Changes will not apply retroactively</strong> to payments
              made before the effective date.
            </p>
            <p className="mt-4">
              Continued use of Premium services after an update constitutes
              acceptance of the revised policy.
            </p>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
