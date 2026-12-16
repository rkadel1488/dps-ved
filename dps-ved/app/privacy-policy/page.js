export const metadata = {
  title: 'Privacy Policy | DPS Biratnagar',
  description: 'Privacy Policy for Delhi Public School, Biratnagar',
};

export default function PrivacyPolicyPage() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px', lineHeight: '1.6' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '24px' }}>Privacy Policy</h1>
      <p style={{ color: '#6b7280', marginBottom: '32px' }}>Last updated: {new Date().toLocaleDateString()}</p>
      
      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px' }}>1. Introduction</h2>
        <p>Welcome to Delhi Public School, Biratnagar. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data and tell you about your privacy rights.</p>
      </section>

      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px' }}>2. Data We Collect</h2>
        <p>We may collect, use, store and transfer different kinds of personal data about students, parents, and staff which we have grouped together as follows:</p>
        <ul style={{ listStyleType: 'disc', paddingLeft: '20px', marginTop: '8px' }}>
          <li>Identity Data (names, usernames, marital status, title, date of birth, gender).</li>
          <li>Contact Data (billing addresses, email addresses, phone numbers).</li>
          <li>Academic Data (attendance, grades, behavior reports).</li>
        </ul>
      </section>

      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px' }}>3. How We Use Your Data</h2>
        <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
        <ul style={{ listStyleType: 'disc', paddingLeft: '20px', marginTop: '8px' }}>
          <li>To enroll students and maintain their academic records.</li>
          <li>To manage our relationship with you.</li>
          <li>To ensure the safety and security of our students and staff.</li>
        </ul>
      </section>

      <section>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px' }}>4. Contact Us</h2>
        <p>If you have any questions about this privacy policy or our privacy practices, please contact us at:</p>
        <p style={{ marginTop: '8px' }}>
          Delhi Public School, Biratnagar<br />
          Email: <a href="mailto:info@dpsbiratnagar.com" style={{ color: '#10B981', textDecoration: 'underline' }}>info@dpsbiratnagar.com</a><br />
          Phone: <a href="tel:+977021123456" style={{ color: '#10B981', textDecoration: 'underline' }}>+977-021-123456</a>
        </p>
      </section>
    </div>
  );
}
