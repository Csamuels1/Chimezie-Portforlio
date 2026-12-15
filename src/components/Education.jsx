import { GraduationCap } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

export function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="section-shell">
        <SectionHeading index="06" eyebrow="Education" title="Engineering foundations." />
        <article className="education-card" data-reveal>
          <div className="education-icon"><GraduationCap size={28} /></div>
          <div><p className="eyebrow">Graduated 2026</p><h3>B.Sc. Software Engineering</h3><p>Federal University of Technology, Akure (FUTA)</p><p>Second Class Upper Division · CGPA 3.95 / 5.00</p></div>
          <span className="education-code">B.SC / SE</span>
        </article>
      </div>
    </section>
  )
}
