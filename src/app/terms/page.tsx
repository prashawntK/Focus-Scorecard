import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — Keep Sailing",
};

export default function TermsPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8 py-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-100">Terms of Service</h1>
        <p className="text-sm text-gray-500 mt-1">Last updated: March 28, 2025</p>
      </div>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">1. Acceptance of Terms</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          By accessing or using Keep Sailing, you agree to be bound by these Terms of Service. If you
          do not agree to these terms, do not use the service.
        </p>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">2. Description of Service</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          Keep Sailing is a personal productivity and accountability app designed to help you track
          goals, habits, chores, and daily scores. The service is provided on a free and paid
          subscription basis.
        </p>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">3. User Accounts</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          You must create an account to use Keep Sailing. You are responsible for maintaining the
          confidentiality of your account credentials and for all activity that occurs under your
          account. You must be at least 13 years old to use this service.
        </p>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">4. Acceptable Use</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          You agree not to misuse the service. This includes, but is not limited to: attempting to
          gain unauthorized access, transmitting harmful content, violating applicable laws, or
          interfering with other users&apos; access to the service.
        </p>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">5. Intellectual Property</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          Keep Sailing and its original content, features, and functionality are owned by us and are
          protected by applicable intellectual property laws. Your personal data and content you
          create within the app remains yours.
        </p>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">6. Subscriptions and Billing</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          Paid subscriptions are billed in advance on a monthly or annual basis. You may cancel at
          any time through the settings page. Cancellations take effect at the end of the current
          billing period. We do not offer refunds for partial periods.
        </p>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">7. Termination</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          You may delete your account at any time from the{" "}
          <Link href="/settings" className="text-primary hover:underline">
            Settings
          </Link>{" "}
          page. We reserve the right to suspend or terminate accounts that violate these terms. Upon
          termination, your data will be permanently deleted.
        </p>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">8. Limitation of Liability</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          Keep Sailing is provided &quot;as is&quot; without warranties of any kind. We are not liable for any
          indirect, incidental, or consequential damages arising from your use of the service. Our
          total liability shall not exceed the amount you paid us in the 12 months preceding the claim.
        </p>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">9. Changes to Terms</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          We may update these terms from time to time. We will notify you of significant changes by
          updating the date at the top of this page. Continued use of the service after changes
          constitutes acceptance of the new terms.
        </p>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">10. Governing Law</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          These terms are governed by applicable law. Any disputes shall be resolved through
          binding arbitration or in courts of competent jurisdiction.
        </p>
      </section>

      <p className="text-center text-xs text-gray-600 pb-4">
        <Link href="/privacy" className="hover:text-gray-400 transition-colors">Privacy Policy</Link>
        {" · "}
        <Link href="/settings" className="hover:text-gray-400 transition-colors">Settings</Link>
      </p>
    </div>
  );
}
