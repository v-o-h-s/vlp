import Navbar from "../../components/Navbar";
import Footer from "../components/Footer";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8">Privacy Policy</h1>
        <p className="text-gray-500 mb-8 font-medium">
          Last updated: January 10, 2026
        </p>

        <section className="prose prose-slate max-w-none space-y-8 text-gray-700">
          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              1. Introduction
            </h2>
            <p>
              Vollio (“we”, “our”, “the Service”) respects your privacy. This
              Privacy Policy explains how we collect, use, and store your
              information when you use our Service.
            </p>
            <p className="mt-2">
              By using Vollio, you consent to the practices described in this
              policy.
            </p>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              2. Information We Collect
            </h2>
            <p>We collect the following types of information:</p>

            <div className="mt-4 space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-black mb-2">
                  a) Account Information
                </h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Name, email, and password (if you create an account)</li>
                  <li>Used to identify and authenticate you</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-black mb-2">
                  b) User Content
                </h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Documents you upload</li>
                  <li>
                    Imported materials from LMS platforms such as Google
                    Classroom
                  </li>
                  <li>
                    Quizzes, flashcards, and other study content you create
                  </li>
                  <li>Stored solely to provide the Service</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-black mb-2">
                  c) Usage Data
                </h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Pages visited, features used, timestamps</li>
                  <li>Helps us improve the Service and troubleshoot issues</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-black mb-2">
                  d) Cookies and Tracking
                </h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Minimal cookies for login/session management</li>
                  <li>Analytics for improving the Service</li>
                </ul>
              </div>
            </div>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              3. How We Use Your Information
            </h2>
            <p>We use your data to:</p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Provide and maintain the Service</li>
              <li>Authenticate and manage your account</li>
              <li>Allow access to your uploaded content and study materials</li>
              <li>Improve the Service based on usage patterns</li>
              <li>Communicate updates or support messages</li>
            </ul>
            <p className="mt-4 font-semibold">
              We <span className="text-black">do not sell or share</span> your
              personal information with third parties for marketing purposes.
            </p>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              4. Data Storage and Security
            </h2>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>
                User content and account information are stored on our secure
                cloud infrastructure.
              </li>
              <li>
                We implement reasonable technical measures to protect data from
                unauthorized access, loss, or alteration.
              </li>
              <li>
                However, we <strong>cannot guarantee</strong> that data will
                always remain secure. Users are responsible for backups of
                critical content.
              </li>
            </ul>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              5. Third-Party Services
            </h2>
            <p>
              We may use third-party services to operate the Service, including:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>LMS integrations (Google Classroom)</li>
              <li>Cloud storage providers</li>
              <li>Analytics tools</li>
            </ul>
            <p className="mt-4">
              These providers only access data as needed to provide the Service.
              We are <strong>not responsible</strong> for their privacy
              practices.
            </p>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              6. User Rights
            </h2>
            <p>You may:</p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Access your personal data</li>
              <li>Request correction or deletion of your data</li>
              <li>
                Delete your account at any time, which removes your content from
                our servers
              </li>
            </ul>
            <p className="mt-4">
              Contact us at{" "}
              <span className="font-bold text-primary">support@vollio.xyz</span>{" "}
              to exercise these rights.
            </p>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              7. Children’s Privacy
            </h2>
            <p>
              The Service is <strong>not directed at children under 13</strong>{" "}
              (or the minimum age in your country). We do not knowingly collect
              personal information from children.
            </p>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              8. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Continued use
              of the Service after changes constitutes acceptance of the updated
              policy.
            </p>
          </div>

          <hr className="border-gray-200" />

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">9. Contact</h2>
            <p>For questions about this Privacy Policy, contact us at:</p>
            <p className="mt-4 font-bold text-primary">support@vollio.xyz</p>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
