import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Keep Sailing",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8 py-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-100">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mt-1">Last updated: March 28, 2025</p>
      </div>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">1. Information We Collect</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          We collect information you provide directly to us when you create an account and use the
          service:
        </p>
        <ul className="text-sm text-gray-400 space-y-1 list-disc list-inside">
          <li>Email address and name (for authentication)</li>
          <li>Goals, chores, journal entries, and productivity data you create</li>
          <li>Timer sessions and daily scores</li>
          <li>App settings and preferences</li>
          <li>Billing information (processed by Stripe — we do not store card details)</li>
        </ul>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">2. How We Use Your Information</h2>
        <p className="text-sm text-gray-400 leading-relaxed">We use your information to:</p>
        <ul className="text-sm text-gray-400 space-y-1 list-disc list-inside">
          <li>Provide, maintain, and improve the service</li>
          <li>Authenticate your account and keep it secure</li>
          <li>Process subscription payments</li>
          <li>Respond to support requests</li>
          <li>Send service-related communications (not marketing)</li>
        </ul>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">3. Third-Party Services</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          We use the following third-party services, each with their own privacy policies:
        </p>
        <ul className="text-sm text-gray-400 space-y-1 list-disc list-inside">
          <li><strong className="text-gray-300">Supabase</strong> — Authentication and database hosting</li>
          <li><strong className="text-gray-300">Stripe</strong> — Payment processing</li>
          <li><strong className="text-gray-300">Vercel</strong> — Application hosting and CDN</li>
        </ul>
        <p className="text-sm text-gray-400 leading-relaxed">
          We do not sell your data to any third parties and do not use any advertising or analytics
          trackers.
        </p>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">4. Cookies</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          We use only essential cookies required for authentication. These are session cookies set
          by Supabase to keep you logged in. We do not use advertising cookies, analytics cookies,
          or any tracking cookies. You can delete these cookies at any time by signing out or
          clearing your browser data.
        </p>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">5. Data Retention</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          We retain your data for as long as your account is active. When you delete your account,
          all your personal data is permanently deleted within 30 days. You can delete your account
          at any time from the{" "}
          <Link href="/settings" className="text-primary hover:underline">
            Settings
          </Link>{" "}
          page.
        </p>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">6. Data Security</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          We use industry-standard security measures including encrypted connections (HTTPS),
          row-level security in our database, and secure authentication tokens. No method of
          transmission over the internet is 100% secure, but we take reasonable precautions.
        </p>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">7. Children&apos;s Privacy</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          Keep Sailing is not directed at children under 13. We do not knowingly collect personal
          information from children under 13. If you believe we have collected information from a
          child under 13, please contact us immediately.
        </p>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">8. Your California Privacy Rights (CCPA)</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          If you are a California resident, you have the following rights under the California
          Consumer Privacy Act (CCPA):
        </p>
        <ul className="text-sm text-gray-400 space-y-2 list-disc list-inside">
          <li>
            <strong className="text-gray-300">Right to Know</strong> — You may request information about
            the categories and specific pieces of personal data we have collected about you.
          </li>
          <li>
            <strong className="text-gray-300">Right to Delete</strong> — You may request deletion of
            your personal data. You can do this directly by deleting your account in{" "}
            <Link href="/settings" className="text-primary hover:underline">Settings</Link>.
          </li>
          <li>
            <strong className="text-gray-300">Right to Opt-Out of Sale</strong> — We do not sell your
            personal information to third parties.
          </li>
          <li>
            <strong className="text-gray-300">Right to Non-Discrimination</strong> — We will not
            discriminate against you for exercising your privacy rights.
          </li>
        </ul>
        <p className="text-sm text-gray-400 leading-relaxed">
          To exercise these rights, you can delete your account directly in the app or contact us at
          the address below.
        </p>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-gray-200">9. Changes to This Policy</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          We may update this privacy policy from time to time. We will notify you of significant
          changes by updating the date at the top of this page. Continued use of the service after
          changes constitutes acceptance of the updated policy.
        </p>
      </section>

      <p className="text-center text-xs text-gray-600 pb-4">
        <Link href="/terms" className="hover:text-gray-400 transition-colors">Terms of Service</Link>
        {" · "}
        <Link href="/settings" className="hover:text-gray-400 transition-colors">Settings</Link>
      </p>
    </div>
  );
}
