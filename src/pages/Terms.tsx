import { Link } from 'wouter';
import { FileText } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    content: `By accessing or using ShopZone, you agree to be bound by these Terms & Conditions and our Privacy Policy. If you do not agree with any part of these terms, you may not use our services. We reserve the right to update these terms at any time, and your continued use of the platform constitutes acceptance of the updated terms.`,
  },
  {
    title: '2. Account Registration',
    content: `To access certain features of ShopZone, you must create an account. You agree to provide accurate, current, and complete information during registration and to keep your account information updated. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account.`,
  },
  {
    title: '3. Products and Pricing',
    content: `ShopZone strives to display accurate product information and pricing. However, we do not warrant that product descriptions, prices, or other content is accurate, complete, or current. We reserve the right to correct errors and to change or update information at any time without prior notice. Prices are subject to change without notice. We reserve the right to limit quantities of any products.`,
  },
  {
    title: '4. Orders and Payment',
    content: `When you place an order, you represent that you are of legal age to form a binding contract. We reserve the right to refuse or cancel any order for any reason, including product availability, errors in pricing, or suspected fraud. Payment must be received before orders are processed. All payments are processed securely by our payment partners.`,
  },
  {
    title: '5. Shipping and Delivery',
    content: `Delivery times are estimates only and are not guaranteed. ShopZone is not responsible for delays caused by shipping carriers, customs, or events beyond our control. Title and risk of loss for items pass to you upon delivery. If your order is lost or damaged in transit, please contact our support team within 7 days of the estimated delivery date.`,
  },
  {
    title: '6. Returns and Refunds',
    content: `We offer a 30-day return policy for most items in their original, unused condition. Items must be returned with all original packaging and accessories. Certain items such as digital products, perishables, and items marked "Final Sale" are non-returnable. Refunds are typically processed within 5-10 business days after we receive the returned item.`,
  },
  {
    title: '7. Intellectual Property',
    content: `All content on ShopZone, including logos, text, graphics, images, and software, is owned by or licensed to ShopZone and is protected by copyright and other intellectual property laws. You may not reproduce, distribute, or create derivative works from our content without our express written permission.`,
  },
  {
    title: '8. Limitation of Liability',
    content: `To the fullest extent permitted by law, ShopZone shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our platform, even if we have been advised of the possibility of such damages. Our total liability to you for any claim shall not exceed the amount you paid for the transaction giving rise to the claim.`,
  },
];

export default function Terms() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
              <FileText size={20} className="text-indigo-600" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">Terms & Conditions</h1>
              <p className="text-xs text-slate-500">Last updated: December 1, 2024 | Effective: January 1, 2025</p>
            </div>
          </div>
          <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
            <p className="text-sm text-amber-800 leading-relaxed">
              <strong>Important:</strong> Please read these Terms & Conditions carefully before using ShopZone. By using our platform, you agree to these terms.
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
        <div className="bg-slate-800 rounded-2xl p-6 mt-6 text-center">
          <h3 className="text-white font-bold text-base mb-2">Questions About These Terms?</h3>
          <p className="text-slate-400 text-sm mb-4">If you have questions about our Terms & Conditions, please contact our legal team.</p>
          <div className="flex gap-3 justify-center">
            <Link href="/contact"><button className="bg-white text-slate-800 font-semibold px-6 py-2.5 rounded-xl hover:bg-slate-100 transition-all text-sm">Contact Us</button></Link>
            <Link href="/privacy-policy"><button className="border border-slate-600 text-slate-300 font-semibold px-6 py-2.5 rounded-xl hover:bg-slate-700 transition-all text-sm">Privacy Policy</button></Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
