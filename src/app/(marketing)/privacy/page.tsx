import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | AgentForge',
  description: 'How we handle, secure, and protect your data.',
}

export default function PrivacyPolicyPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-h1 font-bold sm:text-hero text-text-primary mb-8">Privacy Policy</h1>
        <p className="text-caption text-text-secondary mb-12">Last updated: July 26, 2026</p>
        
        <div className="prose text-text-secondary prose-headings:text-text-primary prose-a:text-brand-primary prose-strong:text-text-primary max-w-none">
          <p>
            At AgentForge ("we", "us", or "our"), we respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you use our website and AI-assisted development platform (collectively, the "Service").
          </p>

          <h2>1. Information We Collect</h2>
          <p>We collect information that you provide directly to us when you register, use the Service, or communicate with us.</p>
          <ul>
            <li><strong>Authentication Data:</strong> When you create an account, we collect your email address, name, and OAuth provider information (e.g., GitHub profile data if you sign in via GitHub).</li>
            <li><strong>Workspace & Project Data:</strong> We store the project files, code, and configurations you create within your WebContainers.</li>
            <li><strong>AI Prompts:</strong> We collect the text prompts you submit to our AI agents to generate code or architecture plans.</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>We use the collected data for the following purposes:</p>
          <ul>
            <li>To provide, maintain, and improve the Service.</li>
            <li>To process your AI prompts and return generated code.</li>
            <li>To monitor usage patterns and perform analytics (using anonymized data).</li>
            <li>To communicate with you regarding updates, security alerts, and support messages.</li>
          </ul>
          <p><strong>Note on AI Training:</strong> We do NOT use your private code or prompts to train our foundational models. Your proprietary code remains yours.</p>

          <h2>3. Cookies and Analytics</h2>
          <p>
            We use cookies and similar tracking technologies to track activity on our Service and hold certain information. We use essential cookies for authentication and session management. We also use third-party analytics providers to understand how our Service is being used, which helps us improve user experience.
          </p>

          <h2>4. Data Retention and Security</h2>
          <p>
            We retain your personal data and project files only for as long as is necessary for the purposes set out in this Privacy Policy. Your code and data are secured with end-to-end encryption at rest and in transit. We use industry-standard security measures, but no method of transmission over the Internet is 100% secure.
          </p>

          <h2>5. Third-Party Providers</h2>
          <p>
            We may employ third-party companies (such as OpenAI, Anthropic, or hosting providers) to facilitate our Service. These third parties have access to your AI prompts strictly for the purpose of generating responses on our behalf and are obligated not to disclose or use it for any other purpose.
          </p>

          <h2>6. User Rights</h2>
          <p>
            Depending on your location (e.g., under GDPR or CCPA), you may have the right to access, correct, delete, or restrict the processing of your personal data. You can export or delete your workspace data directly from your account settings.
          </p>

          <h2>7. Children's Privacy</h2>
          <p>
            Our Service is not intended for use by anyone under the age of 13 (or 16 in certain jurisdictions). We do not knowingly collect personally identifiable information from children.
          </p>

          <h2>8. International Users</h2>
          <p>
            Your information may be transferred to and maintained on computers located outside of your state, province, or country where data protection laws may differ. By using the Service, you consent to this transfer.
          </p>

          <h2>9. Policy Updates</h2>
          <p>
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
          </p>

          <h2>10. Contact Information</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at: <a href="mailto:privacy@agentforge.dev" className="text-brand-primary hover:underline">privacy@agentforge.dev</a>.
          </p>
        </div>
      </div>
    </div>
  )
}
