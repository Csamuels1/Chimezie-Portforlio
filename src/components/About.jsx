import { BrainCircuit, Code2, Network, Workflow } from 'lucide-react'
import headshot from '../assets/portfolio/headshot.jpg'
import { SectionHeading } from './SectionHeading'

const building = ['Multi-agent architectures', 'LLM integrations', 'Voice AI systems', 'Production automation']
const learning = ['Machine Learning', 'Deep Learning', 'NLP & Transformers', 'MLOps & Cloud']

export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="section-shell">
        <SectionHeading index="01" eyebrow="About" title="Systems thinking, built into every layer." />
        <div className="about-grid">
          <div className="portrait-wrap" data-reveal>
            <div className="portrait-frame">
              <img src={headshot} alt="Chimezie Ifeanyi Samuel in a black suit" width="960" height="1280" loading="lazy" />
            </div>
            <div className="portrait-label"><span>Based in</span>Port Harcourt, Nigeria</div>
          </div>
          <div className="about-copy" data-reveal>
            <p className="about-lead">I&apos;m an AI Automation Engineer with 2+ years of experience building multi-agent systems, voice agents, and sales and CRM automation.</p>
            <p>I do my best work where a messy business process needs to become a reliable, monitored automation that non-technical teams can run. My work ranges from Odoo ERP agents to voice agents that take bookings.</p>
            <p>I&apos;m also studying Machine Learning, Deep Learning, NLP, and MLOps, so I can take on more of the ML side of the products I build.</p>
            <div className="about-lists">
              <div className="about-list">
                <div className="mini-heading"><Workflow size={17} /> What I&apos;m building with</div>
                {building.map((item) => <span key={item}>{item}</span>)}
              </div>
              <div className="about-list">
                <div className="mini-heading"><BrainCircuit size={17} /> What I&apos;m learning</div>
                {learning.map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
            <div className="about-signals" aria-label="Engineering focus">
              <span><Network size={15} /> Architecture first</span>
              <span><Code2 size={15} /> Production minded</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
