import Navbar from "../../components/Navbar";
import Footer from "../components/Footer";

export default function TermsOfService() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8">Terms of Service</h1>
        <p className="text-gray-500 mb-8 font-medium">
          Last updated: January 10, 2026
        </p>

        <section className="prose prose-slate max-w-none space-y-8 text-gray-700">
          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using <strong>Vollio</strong> (“the Service”), you
              agree to be bound by these Terms of Service (“Terms”).
            </p>
            <p className="mt-2">
              If you do not agree to these Terms, do not use the Service.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              2. Description of the Service
            </h2>
            <p>
              Vollio is a web-based application designed to help users study and
              review educational content. The Service allows users to:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>upload and view documents,</li>
              <li>
                generate and use study tools such as quizzes and flashcards,
              </li>
              <li>
                import educational materials from third-party learning
                management systems (LMS), including platforms such as Google
                Classroom.
              </li>
            </ul>
            <p className="mt-4">
              Vollio does <strong>not</strong> guarantee academic results,
              learning outcomes, or correctness of generated study materials.
              The Service is intended solely as a study aid.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              3. User Accounts
            </h2>
            <p>
              To access certain features, you may be required to create an
              account.
            </p>
            <p className="mt-2 text-gray-900 font-semibold">
              You are responsible for:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>maintaining the confidentiality of your account</li>
              <li>all activity that occurs under your account</li>
            </ul>
            <p className="mt-4">
              We are not responsible for unauthorized access caused by your
              negligence.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              4. User Content
            </h2>
            <p>
              You retain ownership of any documents or content you upload (“User
              Content”).
            </p>
            <p className="mt-4">
              By using the Service, you grant Vollio a{" "}
              <strong>limited, non-exclusive, temporary license</strong> to
              store, process, and display your content solely for the purpose of
              providing the Service.
            </p>
            <p className="mt-4 text-gray-900 font-semibold">
              You agree <strong>not</strong> to upload:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>illegal content</li>
              <li>copyrighted material you do not have rights to</li>
              <li>malware or harmful files</li>
            </ul>
            <p className="mt-4">
              We reserve the right to remove content or suspend accounts that
              violate these Terms.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              5. Data Storage & Availability
            </h2>
            <p>
              While we take reasonable measures to protect user data,{" "}
              <strong>we do not guarantee</strong> that content will always be
              available, accurate, or free from loss.
            </p>
            <p className="mt-4">
              You are responsible for maintaining your own backups.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              6. Prohibited Use
            </h2>
            <p className="text-gray-900 font-semibold">You agree not to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>abuse, scrape, or reverse-engineer the Service</li>
              <li>attempt to bypass security or usage limits</li>
              <li>use the Service to harm others or the platform</li>
            </ul>
            <p className="mt-4 italic">
              Violation = suspension or termination, no debate.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              7. Termination
            </h2>
            <p>
              We may suspend or terminate your access to the Service at any
              time, with or without notice, if you violate these Terms or misuse
              the Service.
            </p>
            <p className="mt-4">You may stop using the Service at any time.</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              8. Disclaimer of Warranties
            </h2>
            <p>
              The Service is provided{" "}
              <strong>“as is” and “as available”</strong>, without warranties of
              any kind, express or implied.
            </p>
            <p className="mt-4 text-gray-900 font-semibold">
              We do not guarantee:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>uninterrupted service</li>
              <li>error-free operation</li>
              <li>accuracy of outputs or analyses</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              9. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by law, Vollio shall not be liable
              for any indirect, incidental, or consequential damages arising
              from the use or inability to use the Service.
            </p>
            <p className="mt-4">
              Our total liability shall not exceed the amount you paid to use
              the Service, if any.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              10. Changes to the Terms
            </h2>
            <p>
              We may update these Terms from time to time. Continued use of the
              Service after changes constitutes acceptance of the updated Terms.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">
              11. Governing Law
            </h2>
            <p>
              These Terms are governed by and construed in accordance with the
              laws of <strong>Algeria</strong>, without regard to conflict of
              law principles.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-black mb-4">12. Contact</h2>
            <p>For questions regarding these Terms, contact us at:</p>
            <p className="mt-4 font-bold text-primary">support@vollio.xyz</p>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
