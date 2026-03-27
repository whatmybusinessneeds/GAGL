import { PageLayout } from "@/components/layout/PageLayout";

export default function Privacy() {
  return (
    <PageLayout>
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4">Privacy Policy</h1>
          <p className="text-white/70 text-lg">Last updated: March 2026</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg max-w-none">
          <h2 className="text-2xl font-display font-bold text-primary mb-4">1. Introduction</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            CAGL Global Company Limited ("CAGL Global," "we," "us," or "our") is committed to protecting the privacy and security of your personal information. This Privacy Policy describes how we collect, use, disclose, and safeguard your information when you visit our website, engage with our services, or otherwise interact with us.
          </p>

          <h2 className="text-2xl font-display font-bold text-primary mb-4">2. Information We Collect</h2>
          <p className="text-gray-600 mb-3 leading-relaxed">We may collect the following types of information:</p>
          <h3 className="text-lg font-display font-bold text-gray-800 mb-2">Personal Information</h3>
          <ul className="list-disc pl-6 text-gray-600 mb-4 space-y-1">
            <li>Name, email address, phone number, and mailing address</li>
            <li>Company name and job title</li>
            <li>Information provided when submitting inquiries or applications</li>
            <li>Account credentials for our stakeholder portal</li>
          </ul>
          <h3 className="text-lg font-display font-bold text-gray-800 mb-2">Automatically Collected Information</h3>
          <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-1">
            <li>IP address and browser type</li>
            <li>Device information and operating system</li>
            <li>Pages visited, time spent on pages, and referring URLs</li>
            <li>Cookies and similar tracking technologies</li>
          </ul>

          <h2 className="text-2xl font-display font-bold text-primary mb-4">3. How We Use Your Information</h2>
          <p className="text-gray-600 mb-3 leading-relaxed">We use the information we collect for the following purposes:</p>
          <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-1">
            <li>To provide and maintain our services</li>
            <li>To respond to your inquiries and requests</li>
            <li>To process job applications and manage recruitment</li>
            <li>To communicate updates about our projects, services, and company news</li>
            <li>To improve our website and user experience</li>
            <li>To comply with legal and regulatory obligations</li>
            <li>To protect our rights, property, and the safety of our users</li>
          </ul>

          <h2 className="text-2xl font-display font-bold text-primary mb-4">4. Information Sharing and Disclosure</h2>
          <p className="text-gray-600 mb-3 leading-relaxed">We do not sell your personal information. We may share your information with:</p>
          <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-1">
            <li><strong>Service Providers:</strong> Third-party vendors who assist us in operating our website, conducting business, or servicing you</li>
            <li><strong>Business Partners:</strong> Trusted partners involved in joint ventures, collaborations, or project delivery</li>
            <li><strong>Legal Requirements:</strong> When required by law, regulation, legal process, or governmental request</li>
            <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
          </ul>

          <h2 className="text-2xl font-display font-bold text-primary mb-4">5. Data Security</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include encryption, access controls, secure storage, and regular security assessments. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
          </p>

          <h2 className="text-2xl font-display font-bold text-primary mb-4">6. Cookies and Tracking Technologies</h2>
          <p className="text-gray-600 mb-3 leading-relaxed">
            Our website uses cookies and similar technologies to enhance your browsing experience. Cookies are small data files placed on your device that help us:
          </p>
          <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-1">
            <li>Remember your preferences and settings</li>
            <li>Analyze website traffic and usage patterns</li>
            <li>Improve site performance and functionality</li>
          </ul>
          <p className="text-gray-600 mb-6 leading-relaxed">
            You can control cookie settings through your browser preferences. Disabling cookies may limit certain features of our website.
          </p>

          <h2 className="text-2xl font-display font-bold text-primary mb-4">7. Your Rights</h2>
          <p className="text-gray-600 mb-3 leading-relaxed">Depending on your jurisdiction, you may have the right to:</p>
          <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-1">
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your personal information</li>
            <li>Object to or restrict processing of your data</li>
            <li>Withdraw consent where processing is based on consent</li>
          </ul>
          <p className="text-gray-600 mb-6 leading-relaxed">
            To exercise any of these rights, please contact us using the information provided below.
          </p>

          <h2 className="text-2xl font-display font-bold text-primary mb-4">8. Data Retention</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We retain your personal information only for as long as necessary to fulfill the purposes for which it was collected, or as required by applicable laws and regulations. When your data is no longer needed, we will securely delete or anonymize it.
          </p>

          <h2 className="text-2xl font-display font-bold text-primary mb-4">9. Third-Party Links</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.
          </p>

          <h2 className="text-2xl font-display font-bold text-primary mb-4">10. Changes to This Policy</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. Any changes will be posted on this page with the updated effective date. We encourage you to review this policy periodically.
          </p>

          <h2 className="text-2xl font-display font-bold text-primary mb-4">11. Contact Us</h2>
          <p className="text-gray-600 mb-2 leading-relaxed">
            If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-gray-600">
            <p className="font-semibold text-primary mb-2">CAGL Global Company Limited</p>
            <p>128-132, Old Michelin Compound</p>
            <p>Trans Amadi Industrial Layout</p>
            <p>Port-Harcourt, Nigeria</p>
            <p className="mt-2">Email: info@caglglobal.com</p>
            <p>Phone: +234 906 4670 459</p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
