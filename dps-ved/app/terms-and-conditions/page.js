export const metadata = {
  title: 'Terms & Conditions | DPS Biratnagar',
  description: 'Terms and Conditions for Delhi Public School, Biratnagar',
};

export default function TermsAndConditionsPage() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px', lineHeight: '1.6' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '24px' }}>Terms & Conditions</h1>
      <p style={{ color: '#6b7280', marginBottom: '32px' }}>Last updated: {new Date().toLocaleDateString()}</p>
      
      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px' }}>1. Acceptance of Terms</h2>
        <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using this websites particular services, you shall be subject to any posted guidelines or rules applicable to such services.</p>
      </section>

      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px' }}>2. School Policies</h2>
        <p>All students and parents must adhere to the rules, regulations, and policies set forth by Delhi Public School, Biratnagar in the student handbook and official communications. The school reserves the right to modify these policies at any time.</p>
      </section>

      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px' }}>3. Fee Payment</h2>
        <p>Parents/Guardians agree to pay all applicable school fees on time. Late payments may incur additional charges or result in the suspension of student services as outlined in the fee policy.</p>
      </section>

      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px' }}>4. Intellectual Property</h2>
        <p>The content, organization, graphics, design, compilation, and other matters related to the Site are protected under applicable copyrights, trademarks, and other proprietary rights. The copying, redistribution, use, or publication by you of any such matters or any part of the Site is strictly prohibited.</p>
      </section>

      <section>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px' }}>5. Contact Information</h2>
        <p>For any questions regarding these terms, please contact us at:</p>
        <p style={{ marginTop: '8px' }}>
          Delhi Public School, Biratnagar<br />
          Email: <a href="mailto:info@dpsbiratnagar.com" style={{ color: '#10B981', textDecoration: 'underline' }}>info@dpsbiratnagar.com</a><br />
          Phone: <a href="tel:+977021123456" style={{ color: '#10B981', textDecoration: 'underline' }}>+977-021-123456</a>
        </p>
      </section>
    </div>
  );
}
