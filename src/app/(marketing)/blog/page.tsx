import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blog | AgentForge',
  description: 'Insights, tutorials, and engineering deep dives from the AgentForge team.',
}

const featuredPost = {
  id: 1,
  title: 'How we built a multi-agent orchestration engine in the browser',
  href: '#',
  description:
    'A technical deep dive into the architecture that powers AgentForge. Learn how we manage state, context windows, and inter-agent communication entirely within a WebWorker environment.',
  date: 'Jul 24, 2026',
  datetime: '2026-07-24',
  category: { name: 'Engineering', href: '#' },
  author: {
    name: 'Aman Singh',
    role: 'Co-Founder / CTO',
    imageUrl: 'https://avatars.githubusercontent.com/u/1?v=4',
  },
}

const posts = [
  {
    id: 2,
    title: 'Introducing WebContainers for instant AI previews',
    href: '#',
    description: 'Why we chose WebContainers over remote microVMs to power our live preview environment, reducing latency to zero and enhancing security.',
    date: 'Jul 15, 2026',
    datetime: '2026-07-15',
    category: { name: 'Product', href: '#' },
    author: {
      name: 'Sarah Chen',
      role: 'Product Lead',
    },
  },
  {
    id: 3,
    title: 'Prompt Engineering 101: Getting the best results from the Architect Agent',
    href: '#',
    description: 'Learn the strategies and patterns for writing effective requirements that our Architect agent can seamlessly translate into scalable system designs.',
    date: 'Jul 02, 2026',
    datetime: '2026-07-02',
    category: { name: 'Guides', href: '#' },
    author: {
      name: 'David Kim',
      role: 'Developer Advocate',
    },
  },
  {
    id: 4,
    title: 'AgentForge v1.0 Beta is live',
    href: '#',
    description: 'Today we are opening our doors to the public. Read about our journey to this milestone and what you can expect in the coming months.',
    date: 'Jun 28, 2026',
    datetime: '2026-06-28',
    category: { name: 'Releases', href: '#' },
    author: {
      name: 'Mira Desai',
      role: 'CEO',
    },
  },
]

const categories = ['All', 'Engineering', 'AI', 'Product', 'Releases', 'Tutorials', 'Guides']

export default function BlogPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-h1 font-bold tracking-tight text-text-primary sm:text-hero">The AgentForge Blog</h1>
          <p className="mt-6 text-h3 leading-8 text-text-secondary">
            News, engineering deep dives, and perspectives on the future of AI-assisted software development.
          </p>
        </div>

        {/* Categories */}
        <div className="mt-16 flex justify-center gap-2 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-caption font-medium transition-colors ${
                category === 'All' 
                  ? 'bg-brand-primary text-text-primary shadow-brand-glow' 
                  : 'bg-bg-glass backdrop-glass border border-border-default text-text-secondary hover:text-text-primary hover:bg-bg-elevated hover:border-border-strong'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        <div className="mx-auto mt-16 max-w-2xl lg:max-w-none">
          <article className="relative isolate flex flex-col gap-8 lg:flex-row p-8 rounded-3xl bg-bg-glass backdrop-glass border border-border-default hover:border-border-strong hover:shadow-brand-glow transition-all duration-300 group">
            <div className="lg:w-1/2 flex flex-col justify-center">
              <div className="flex items-center gap-x-4 text-caption mb-6">
                <time dateTime={featuredPost.datetime} className="text-text-secondary">
                  {featuredPost.date}
                </time>
                <span className="relative z-10 rounded-full bg-brand-subtle px-3 py-1.5 font-medium text-brand-primary">
                  {featuredPost.category.name}
                </span>
              </div>
              <h2 className="text-h2 font-bold text-text-primary group-hover:text-brand-primary transition-colors">
                <Link href={featuredPost.href}>
                  <span className="absolute inset-0" />
                  {featuredPost.title}
                </Link>
              </h2>
              <p className="mt-6 text-h3 leading-8 text-text-secondary">
                {featuredPost.description}
              </p>
              <div className="mt-8 flex items-center gap-x-4">
                <div className="text-body leading-6">
                  <p className="font-semibold text-text-primary">
                    <span className="absolute inset-0" />
                    {featuredPost.author.name}
                  </p>
                  <p className="text-text-secondary">{featuredPost.author.role}</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 h-64 lg:h-auto bg-gradient-to-br from-brand-primary/20 to-brand-hover/20 rounded-2xl border border-border-default flex items-center justify-center">
               <div className="text-brand-primary/40 font-mono text-caption">[ Featured Article Cover Image ]</div>
            </div>
          </article>
        </div>

        {/* Recent Posts Grid */}
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="flex flex-col items-start justify-between group">
              <div className="w-full h-48 bg-bg-glass backdrop-glass border border-border-default rounded-2xl mb-8 flex items-center justify-center transition-all group-hover:border-border-strong group-hover:shadow-brand-glow">
                 <div className="text-text-secondary/40 font-mono text-caption">[ Cover Image ]</div>
              </div>
              <div className="flex items-center gap-x-4 text-caption">
                <time dateTime={post.datetime} className="text-text-secondary">
                  {post.date}
                </time>
                <span className="relative z-10 rounded-full bg-bg-surface border border-border-default px-3 py-1.5 font-medium text-text-primary">
                  {post.category.name}
                </span>
              </div>
              <div className="group relative">
                <h3 className="mt-3 text-h3 font-semibold text-text-primary group-hover:text-brand-primary transition-colors">
                  <Link href={post.href}>
                    <span className="absolute inset-0" />
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-5 line-clamp-3 text-body leading-6 text-text-secondary">
                  {post.description}
                </p>
              </div>
              <div className="relative mt-8 flex items-center gap-x-4">
                <div className="text-body leading-6">
                  <p className="font-semibold text-text-primary">
                    <span className="absolute inset-0" />
                    {post.author.name}
                  </p>
                  <p className="text-text-secondary">{post.author.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        
        <div className="mt-16 flex justify-center">
           <button className="flex items-center gap-2 text-body font-semibold text-brand-primary hover:text-brand-hover transition-colors">
             View all articles <ArrowRight className="h-4 w-4" />
           </button>
        </div>
      </div>
    </div>
  )
}
