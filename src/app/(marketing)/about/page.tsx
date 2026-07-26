import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us | AgentForge',
  description: 'Our mission is to democratize software engineering by building an AI-first development platform that empowers anyone to bring their ideas to life.',
}

const stats = [
  { label: 'Founded', value: '2025' },
  { label: 'Employees', value: 'Remote-first' },
  { label: 'Headquarters', value: 'San Francisco, CA' },
  { label: 'Funding', value: 'Backed by top-tier VCs' },
]

const values = [
  {
    name: 'AI-First Thinking',
    description: 'We believe AI is not a feature, but a fundamental shift in how software should be constructed. We design our systems assuming an AI will be the primary operator, with humans in a supervisory role.',
  },
  {
    name: 'Developer Experience First',
    description: 'Even though our agents write the code, the resulting architecture must be clean, maintainable, and adhere to best practices. We refuse to generate "black box" spaghetti code.',
  },
  {
    name: 'Iterative Velocity',
    description: 'The faster you can see your changes, the faster you can innovate. This is why we built our in-browser WebContainer runtime, eliminating the friction of local environments.',
  },
  {
    name: 'Radical Transparency',
    description: 'We strive for open communication, both within our team and with our users. If a feature fails or an agent hallucination occurs, we are upfront about the limitations and how we are fixing it.',
  }
]

export default function AboutPage() {
  return (
    <div className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-h1 font-bold sm:text-hero text-text-primary">Our Mission</h2>
          <p className="mt-6 text-h3 leading-8 text-text-secondary">
            We are building AgentForge to democratize software engineering. We believe that the ability to create software should not be gated by years of learning complex syntax and configuring environments. Instead, anyone with a clear idea and logical reasoning should be able to build production-grade applications.
          </p>
        </div>
        <div className="mx-auto mt-10 max-w-2xl lg:mx-0 lg:max-w-none">
          <dl className="mt-16 grid grid-cols-1 gap-8 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="text-body leading-7 text-text-secondary">{stat.label}</dt>
                <dd className="text-h3 font-bold leading-9 tracking-tight text-text-primary">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-32 sm:mt-40 xl:mx-auto xl:max-w-7xl">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="text-h2 font-bold tracking-tight text-text-primary">Why we built it</h2>
            <p className="mt-6 text-body leading-8 text-text-secondary">
              For decades, the barrier to entry for software development has remained stubbornly high. As large language models became capable of writing code, we saw a glimpse of the future. However, standard chat interfaces fall short when tasked with building complex, multi-file applications.
            </p>
            <p className="mt-6 text-body leading-8 text-text-secondary">
              We realized that to truly leverage AI, we needed an orchestration engine—a multi-agent system where different AI personas (Architect, Coder, Reviewer) collaborate, debate, and verify code within a sandboxed runtime. Thus, AgentForge was born.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-32 max-w-7xl sm:mt-40">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="text-h2 font-bold tracking-tight text-text-primary">Our Values</h2>
            <p className="mt-6 text-body leading-8 text-text-secondary">
              These principles guide how we build our product, grow our team, and interact with our community.
            </p>
          </div>
          <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 text-body leading-7 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.name}>
                <dt className="font-semibold text-text-primary">{value.name}</dt>
                <dd className="mt-1 text-text-secondary">{value.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
