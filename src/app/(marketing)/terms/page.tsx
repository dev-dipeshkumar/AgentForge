import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service | AgentForge',
  description: 'Terms and conditions for using the AgentForge platform.',
}

export default function TermsPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-h1 font-bold sm:text-hero text-text-primary mb-8">Terms of Service</h1>
        <p className="text-caption text-text-secondary mb-12">Last updated: July 26, 2026</p>
        
        <div className="prose text-text-secondary prose-headings:text-text-primary prose-a:text-brand-primary prose-strong:text-text-primary max-w-none">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using AgentForge ("Service"), you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the Service.
          </p>

          <h2>2. Accounts and Subscriptions</h2>
          <p>
            You must provide accurate information when creating an account. You are responsible for safeguarding your account credentials. Subscriptions are billed in advance on a recurring basis. You may cancel your subscription at any time, but we do not provide prorated refunds for mid-cycle cancellations.
          </p>

          <h2>3. Fair Use Policy</h2>
          <p>
            While certain plans offer "unlimited" AI generations, this is subject to our Fair Use Policy. We reserve the right to throttle or suspend accounts that exhibit abusive behavior, automated scraping, or usage that significantly degrades the experience for other users.
          </p>

          <h2>4. AI-Generated Content and Ownership</h2>
          <p>
            <strong>Your Ownership:</strong> You retain all ownership rights to the code and applications generated using AgentForge based on your prompts. We claim no intellectual property rights over the output generated for you.
          </p>
          <p>
            <strong>Our Intellectual Property:</strong> The AgentForge platform, including its original code, multi-agent orchestration logic, and UI design, remains the exclusive property of AgentForge, Inc.
          </p>

          <h2>5. User Responsibilities and Prohibited Usage</h2>
          <p>You agree NOT to use the Service to:</p>
          <ul>
            <li>Generate malicious code, malware, or exploit scripts.</li>
            <li>Violate any applicable national or international law.</li>
            <li>Infringe upon the intellectual property rights of others.</li>
            <li>Attempt to reverse-engineer our proprietary AI orchestration algorithms.</li>
          </ul>

          <h2>6. Termination</h2>
          <p>
            We may terminate or suspend your account immediately, without prior notice or liability, for any reason, including without limitation if you breach these Terms. Upon termination, your right to use the Service will immediately cease.
          </p>

          <h2>7. Disclaimers</h2>
          <p>
            The Service is provided on an "AS IS" and "AS AVAILABLE" basis. While our AI agents are designed to write high-quality code, they may occasionally produce errors, hallucinations, or insecure implementations. You are responsible for reviewing and testing all generated code before deploying it to production.
          </p>

          <h2>8. Limitation of Liability</h2>
          <p>
            In no event shall AgentForge, Inc., its directors, employees, or partners be liable for any indirect, incidental, special, consequential or punitive damages, including loss of profits, data, or use, arising out of your access to or use of the Service.
          </p>

          <h2>9. Governing Law</h2>
          <p>
            These Terms shall be governed and construed in accordance with the laws of the State of California, United States, without regard to its conflict of law provisions.
          </p>

          <h2>10. Contact Us</h2>
          <p>
            If you have any questions about these Terms, please contact us at <a href="mailto:legal@agentforge.dev" className="text-brand-primary hover:underline">legal@agentforge.dev</a>.
          </p>
        </div>
      </div>
    </div>
  )
}
