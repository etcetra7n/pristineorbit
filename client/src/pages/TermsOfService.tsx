import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-6">Terms of Service</h1>
        <p className="mb-4">Last updated: October 4, 2025</p>
        <h2 className="text-2xl font-semibold mt-8 mb-2">Acceptance of Terms</h2>
        <p className="mb-4">By accessing or using the Pristine Orbit website and services, you agree to be bound by these Terms of Service.</p>
        <h2 className="text-2xl font-semibold mt-8 mb-2">Use of Services</h2>
        <ul className="list-disc pl-6 mb-4">
          <li>You agree to use our services only for lawful purposes.</li>
          <li>You must not misuse or interfere with our services or try to access them using a method other than the interface provided.</li>
        </ul>
        <h2 className="text-2xl font-semibold mt-8 mb-2">Intellectual Property</h2>
        <p className="mb-4">All content, trademarks, and data on this site are the property of Pristine Orbit or its licensors.</p>
        <h2 className="text-2xl font-semibold mt-8 mb-2">Limitation of Liability</h2>
        <p className="mb-4">Pristine Orbit is not liable for any damages or losses resulting from your use of our website or services.</p>
        <h2 className="text-2xl font-semibold mt-8 mb-2">Changes to Terms</h2>
        <p className="mb-4">We may update these Terms of Service from time to time. Continued use of the site means you accept the changes.</p>
        <h2 className="text-2xl font-semibold mt-8 mb-2">Contact Us</h2>
        <p>If you have any questions about these Terms, please contact us at info@pristineorbit.com.</p>
      </main>
      <Footer />
    </div>
  );
}
