import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
        <p className="mb-4">Last updated: October 4, 2025</p>
        <p className="mb-4">Pristine Orbit is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or use our services.</p>
        <h2 className="text-2xl font-semibold mt-8 mb-2">Information We Collect</h2>
        <ul className="list-disc pl-6 mb-4">
          <li>Personal identification information (Name, email address, etc.)</li>
          <li>Usage data and cookies</li>
        </ul>
        <h2 className="text-2xl font-semibold mt-8 mb-2">How We Use Your Information</h2>
        <ul className="list-disc pl-6 mb-4">
          <li>To provide and maintain our services</li>
          <li>To communicate with you</li>
          <li>To improve our website and services</li>
        </ul>
        <h2 className="text-2xl font-semibold mt-8 mb-2">Your Rights</h2>
        <p className="mb-4">You have the right to access, update, or delete your personal information. To exercise these rights, please contact us at info@pristineorbit.com.</p>
        <h2 className="text-2xl font-semibold mt-8 mb-2">Contact Us</h2>
        <p>If you have any questions about this Privacy Policy, please contact us at info@pristineorbit.com.</p>
      </main>
      <Footer />
    </div>
  );
}
