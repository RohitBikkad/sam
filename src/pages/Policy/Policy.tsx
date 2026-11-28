// Policy pages (Terms, Privacy, Refund, etc.)
import { Breadcrumb } from '../../components/UI/UI';
import './Policy.css';

type PolicyType = 'terms' | 'privacy' | 'refund' | 'terms-of-use' | 'vendor-agreement';

function getPolicyContent(type: PolicyType) {
  switch (type) {
    case 'terms':
      return {
        title: 'Terms and Conditions',
        sections: [
          { heading: 'Acceptance of Terms', text: 'By accessing and using the MY MR SAM website and services, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services.' },
          { heading: 'Use of Services', text: 'Our services are available to users who are at least 18 years of age. You may use our services only for lawful purposes and in accordance with these terms.' },
          { heading: 'Product Information', text: 'We strive to display product information as accurately as possible. However, we do not warrant that product descriptions, prices, or other content is accurate, complete, or error-free.' },
          { heading: 'Service Bookings', text: 'Service bookings are subject to availability and confirmation by our team. A booking is confirmed only when you receive an explicit confirmation from MR SAM.' },
          { heading: 'Payments', text: 'Payments are processed securely. Prices are in Indian Rupees (₹) and inclusive of applicable taxes unless stated otherwise.' },
          { heading: 'Governing Law', text: 'These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in India.' },
        ],
      };
    case 'privacy':
      return {
        title: 'Privacy Policy',
        sections: [
          { heading: 'Information We Collect', text: 'We collect information you provide directly (name, email, phone, delivery address) when creating an account, placing an order, or booking a service. We also collect usage data and device information.' },
          { heading: 'How We Use Your Information', text: 'We use your information to process orders, confirm service bookings, send order and service updates, provide customer support, and improve our services.' },
          { heading: 'Data Sharing', text: 'We do not sell your personal information. We share information with service providers who help us deliver our services (payment processors, delivery partners, service professionals).' },
          { heading: 'Cookies', text: 'We use cookies to improve your browsing experience, remember your preferences, and analyse site traffic.' },
          { heading: 'Your Rights', text: 'You have the right to access, correct, or delete your personal information. Contact us at hello@mymrsam.com to exercise these rights.' },
          { heading: 'Contact', text: 'For privacy-related questions, contact us at hello@mymrsam.com.' },
        ],
      };
    case 'refund':
      return {
        title: 'Refund Policy',
        sections: [
          { heading: 'Product Returns', text: 'Products may be returned within 7 days of delivery if they arrive damaged, defective, or incorrect. Contact our support team to initiate a return.' },
          { heading: 'Non-returnable Items', text: 'Perishable items (pet food opened), personalised products, and items marked as non-returnable cannot be returned.' },
          { heading: 'Service Cancellations', text: 'Service bookings may be cancelled up to 24 hours before the scheduled appointment. Cancellations made less than 24 hours in advance may incur a cancellation fee.' },
          { heading: 'Refund Processing', text: 'Approved refunds are processed within 7–10 business days to the original payment method.' },
          { heading: 'How to Request a Refund', text: 'Contact our support team at hello@mymrsam.com or via WhatsApp with your order ID and reason for the return.' },
        ],
      };
    default:
      return {
        title: 'Policy',
        sections: [{ heading: 'Information', text: 'Please contact us for more information about this policy.' }],
      };
  }
}

export function PolicyPage({ type }: { type: PolicyType }) {
  const { title, sections } = getPolicyContent(type);
  return (
    <main id="main-content" className="policy-page page-content">
      <div className="container">
        <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: title }]} />
        <div className="policy-content">
          <h1 className="policy-title">{title}</h1>
          <p className="policy-updated">Last updated: November 2024</p>
          {sections.map((s, i) => (
            <section key={i} className="policy-section">
              <h2 className="policy-section-heading">{s.heading}</h2>
              <p className="policy-section-text">{s.text}</p>
            </section>
          ))}
          <div className="policy-contact">
            <p>Questions about this policy? <a href="mailto:info@mymrsam.com">info@mymrsam.com</a></p>
          </div>
        </div>
      </div>
    </main>
  );
}

