import type { PropsWithChildren } from 'react'
import { ArrowUpRight, FileText, Mail } from 'lucide-react'
import { profile } from '../../data/portfolio'

export function Contact({ children }: PropsWithChildren) {
  return (
    <footer id="contact">
      <div className="contact">
        <div className="section-heading">
          <span>CONTACT</span>
          <h2>연락처</h2>
        </div>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>
            <Mail size={18} />
            {profile.email}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={17} />
          </a>
          <a href={profile.resume} target="_blank" rel="noreferrer">
            <FileText size={17} />
            포트폴리오 PDF
          </a>
        </div>
      </div>
      {children}
    </footer>
  )
}
