import { useForm, type SubmitHandler } from 'react-hook-form';
import { CheckBox } from './components';
import './App.css';

interface FormData {
  // User preferences
  termsAccepted: boolean;
  privacyPolicy: boolean;
  newsletter: boolean;
  notifications: boolean;

  // Account settings
  twoFactorAuth: boolean;
  emailUpdates: boolean;

  // Marketing preferences
  promotionalEmails: boolean;
  productUpdates: boolean;

  // Additional options
  dataProcessing: boolean;
  cookieConsent: boolean;
}

function App() {
  const {
    watch,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = useForm<FormData>({
    defaultValues: {
      termsAccepted: false,
      privacyPolicy: false,
      newsletter: true, // Pre-checked example
      notifications: false,
      twoFactorAuth: false,
      emailUpdates: true, // Pre-checked example
      promotionalEmails: false,
      productUpdates: false,
      dataProcessing: false,
      cookieConsent: false,
    },
  });

  const onSubmit: SubmitHandler<FormData> = data => {
    console.log('Form submitted with data:', data);
    console.log('📋 User Preferences:', {
      'Terms Accepted': data.termsAccepted,
      'Privacy Policy': data.privacyPolicy,
      Newsletter: data.newsletter,
      Notifications: data.notifications,
    });
    console.log('🔐 Account Settings:', {
      'Two Factor Auth': data.twoFactorAuth,
      'Email Updates': data.emailUpdates,
    });
    console.log('📧 Marketing Preferences:', {
      'Promotional Emails': data.promotionalEmails,
      'Product Updates': data.productUpdates,
    });
    console.log('⚙️ Additional Options:', {
      'Data Processing': data.dataProcessing,
      'Cookie Consent': data.cookieConsent,
    });
    alert('Form submitted! Check console for details.');
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '700px', margin: '0 auto' }}>
      <h1>CheckBox Form with React Hook Form</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
      >
        {/* User Agreement Section */}
        <section>
          <h2>User Agreement</h2>
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <CheckBox
              title="Terms & Conditions"
              label="I agree to the terms and conditions"
              checked={watch('termsAccepted')}
              onChange={checked => setValue('termsAccepted', checked)}
              required
              helperText="You must accept the terms to continue"
            />

            <CheckBox
              title="Privacy Policy"
              label="I have read and accept the privacy policy"
              checked={watch('privacyPolicy')}
              onChange={checked => setValue('privacyPolicy', checked)}
              required
              helperText="Required for account creation"
            />

            <CheckBox
              title="Data Processing"
              label="I consent to data processing for service improvement"
              checked={watch('dataProcessing')}
              onChange={checked => setValue('dataProcessing', checked)}
              helperText="Optional - helps us improve our services"
            />
          </div>
        </section>

        {/* Communication Preferences */}
        <section>
          <h2>Communication Preferences</h2>
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <CheckBox
              title="Newsletter Subscription"
              label="Subscribe to our newsletter"
              checked={watch('newsletter')}
              onChange={checked => setValue('newsletter', checked)}
              helperText="Get weekly updates about new features and releases"
            />

            <CheckBox
              title="Push Notifications"
              label="Enable push notifications"
              checked={watch('notifications')}
              onChange={checked => setValue('notifications', checked)}
              helperText="Receive instant alerts for important updates"
            />

            <CheckBox
              title="Email Updates"
              label="Receive account and security updates via email"
              checked={watch('emailUpdates')}
              onChange={checked => setValue('emailUpdates', checked)}
              helperText="Important security notifications and account changes"
            />
          </div>
        </section>

        {/* Account Security */}
        <section>
          <h2>Account Security</h2>
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <CheckBox
              title="Two-Factor Authentication"
              label="Enable two-factor authentication for enhanced security"
              checked={watch('twoFactorAuth')}
              onChange={checked => setValue('twoFactorAuth', checked)}
              helperText="Recommended for better account protection"
            />

            <CheckBox
              title="Cookie Consent"
              label="Allow cookies for personalized experience"
              checked={watch('cookieConsent')}
              onChange={checked => setValue('cookieConsent', checked)}
              helperText="Helps us provide better user experience"
            />
          </div>
        </section>

        {/* Marketing Preferences */}
        <section>
          <h2>Marketing Preferences</h2>
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <CheckBox
              title="Promotional Emails"
              label="Receive promotional offers and discounts"
              checked={watch('promotionalEmails')}
              onChange={checked => setValue('promotionalEmails', checked)}
              helperText="Get exclusive deals and special offers"
            />

            <CheckBox
              title="Product Updates"
              label="Get notified about new product releases"
              checked={watch('productUpdates')}
              onChange={checked => setValue('productUpdates', checked)}
              helperText="Be the first to know about new features"
            />
          </div>
        </section>

        {/* Form Controls */}
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            padding: '1.5rem',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            borderTop: '3px solid #3b82f6',
          }}
        >
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              padding: '12px 24px',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              opacity: isSubmitting ? 0.7 : 1,
            }}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Form'}
          </button>

          <button
            type="button"
            onClick={() => reset()}
            style={{
              padding: '12px 24px',
              backgroundColor: '#6b7280',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Reset Form
          </button>
        </div>

        {/* Current Form State Display */}
        <section>
          <h2>Current Form State (Live Preview)</h2>
          <div
            style={{
              backgroundColor: '#f0f9ff',
              padding: '1.5rem',
              borderRadius: '8px',
              fontSize: '14px',
              fontFamily: 'monospace',
            }}
          >
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
              {JSON.stringify(watch(), null, 2)}
            </pre>
          </div>
        </section>
      </form>
    </div>
  );
}

export default App;
