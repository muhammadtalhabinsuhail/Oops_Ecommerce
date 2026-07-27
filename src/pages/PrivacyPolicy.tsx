import { Link } from 'wouter';
import { Shield } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const SECTIONS = [
  {
    title: '1. Information We Collect',
    content: `When you use ShopZone, we collect information you provide directly to us, including personal information such as your name, email address, phone number, and shipping address when you create an account or place an order. We also collect payment information (processed securely by our payment processors), browsing behavior on our platform, and device and usage data such as your IP address, browser type, and pages visited.`,
  },
  {
    title: '2. How We Use Your Information',
    content: `We use the information we collect to process and fulfill your orders, send you order confirmations and shipping updates, provide customer support, personalize your shopping experience, send promotional communications (with your consent), detect and prevent fraud, and improve our platform and services. We never sell your personal information to third parties.`,
  },
  {
    title: '3. Information Sharing',
    content: `We share your information with trusted service providers who assist us in operating our platform, including payment processors, shipping carriers, and email service providers. These partners are contractually obligated to protect your information and use it only for the services they provide to us. We may also disclose information when required by law or to protect the rights and safety of our users.`,
  },
  {
    title: '4. Data Security',
    content: `We implement industry-standard security measures to protect your personal information, including 256-bit SSL encryption for all data transmission, secure storage with access controls, regular security audits and vulnerability testing, and PCI DSS compliance for payment processing. However, no method of transmission over the internet is 100% secure, and we encourage you to use strong, unique passwords for your account.`,
  },
  {
    title: '5. Cookies and Tracking',
    content: `We use cookies and similar tracking technologies to remember your preferences, keep you logged in, analyze site traffic and usage, and serve relevant advertisements. You can control cookie settings through your browser settings, though disabling certain cookies may affect platform functionality. We also use analytics tools like Google Analytics to understand how users interact with our platform.`,
  },
  {
    title: '6. Your Rights and Choices',
    content: `You have the right to access, update, or delete your personal information through your account settings. You can opt out of marketing emails by clicking "Unsubscribe" in any marketing email or through your account preferences. California residents have additional rights under CCPA, including the right to know what personal information is collected and the right to opt out of the sale of personal information.`,
  },
  {
    title: '7. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time to reflect changes in our practices or for legal reasons. We will notify you of significant changes by email or through a prominent notice on our platform. Your continued use of ShopZone after such changes constitutes your acceptance of the updated policy. We encourage you to review this policy periodically.`,
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
              <Shield size={20} className="text-indigo-600" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">Privacy Policy</h1>
              <p className="text-xs text-slate-500">Last updated: December 1, 2024</p>
            </div>
          </div>
          <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
            <p className="text-sm text-indigo-800 leading-relaxed">
              At ShopZone, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your personal information when you use our platform. Please read this policy carefully.
            </p>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-4">
          {SECTIONS.map(s => (
            <div key={s.title} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <h2 className="text-base font-bold text-slate-900 mb-3">{s.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{s.content}</p>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div className="bg-indigo-600 rounded-2xl p-6 mt-6 text-center">
          <h3 className="text-white font-bold text-base mb-2">Questions About Your Privacy?</h3>
          <p className="text-indigo-200 text-sm mb-4">Contact our Data Privacy team at privacy@shopzone.com or through our contact form.</p>
          <Link href="/contact"><button className="bg-white text-indigo-700 font-semibold px-6 py-2.5 rounded-xl hover:bg-white/90 transition-all text-sm">Contact Us</button></Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
