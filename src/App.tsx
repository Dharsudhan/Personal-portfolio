import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  BrainCircuit,
  ChevronDown,
  CircleHelp,
  Code2,
  ExternalLink,
  FileCheck2,
  Layers3,
  Menu,
  Network,
  Sparkles,
  X,
} from 'lucide-react';

type Lane = 'AI & data' | 'Systems' | 'Automation' | 'Design';
type Credential = {
  title: string;
  issuer: string;
  date: string;
  lane: Lane;
  detail: string;
};

type AdditionalEvidence = {
  title: string;
  issuer: string;
  date: string;
  detail: string;
  photos: string[];
};

const credentials: Credential[] = [
  { title: 'Explore Generative AI', issuer: 'Microsoft Learn', date: '02 Sep 2025', lane: 'AI & data', detail: 'A verified Microsoft Learn achievement covering foundational generative AI concepts and practical possibilities.' },
  { title: 'Deep Learning Onramp', issuer: 'MathWorks Training Services', date: '24 Sep 2025', lane: 'AI & data', detail: 'Course completion certificate with 100% of the self-paced training course completed.' },
  { title: 'Statistics Onramp', issuer: 'MathWorks Training Services', date: '24 Sep 2025', lane: 'AI & data', detail: 'Course completion certificate with 100% of the self-paced training course completed.' },
  { title: 'MongoDB and AI Fundamentals - ICT Academy Learnathon 2025', issuer: 'ICT Academy & MongoDB', date: '24 Sep 2025', lane: 'Systems', detail: 'Proof of completion for core MongoDB and AI fundamentals, issued through the ICT Academy Learnathon 2025.' },
  { title: 'Certified Essentials Automation Professional', issuer: 'Automation Anywhere', date: '24 Sep 2025', lane: 'Automation', detail: 'Essentials Developer certification demonstrating a grounding in automation workflows and the Automation Anywhere platform.' },
  { title: 'Describe basic cybersecurity threats, attacks, and mitigations', issuer: 'Microsoft Learn', date: '02 Sep 2025', lane: 'Systems', detail: 'A verified Microsoft Learn achievement focused on understanding common threats, attacks, and mitigation fundamentals.' },
  { title: 'Introduction to BIM for the AECO industry', issuer: 'Autodesk', date: '22 Sep 2025', lane: 'Design', detail: 'Certificate of completion for a five-hour introduction to Building Information Modeling in the AECO industry.' },
  { title: 'Design a dream destination using Microsoft Copilot', issuer: 'Microsoft Learn', date: '02 Sep 2025', lane: 'Design', detail: 'A verified Microsoft Learn achievement exploring creative problem-solving with Microsoft Copilot.' },
];

const additionalEvidence: AdditionalEvidence[] = [
  {
    title: 'MERN Stack Internship Completion Letter',
    issuer: 'Gateway Software Solutions',
    date: '25 Jul – 17 Aug 2024',
    detail: 'Internship completion letter confirming a MERN Stack internship during the listed period.',
    photos: ['/evidence/gateway-internship-letter.jpg'],
  },
  {
    title: 'TechQuora 2025 Paper Presentation',
    issuer: 'Hindusthan College of Engineering and Technology',
    date: '14 Mar 2025',
    detail: 'Certificate of participation in a paper presentation at the National Level Technical Symposium TechQuora 2025.',
    photos: ['/evidence/techquora-2025-paper.jpg', '/evidence/techquora-2025-paper-alt.jpg'],
  },
  {
    title: 'NCIECT-24 Paper Presentation',
    issuer: 'Hindusthan Institute of Technology',
    date: '04 Apr 2024',
    detail: 'Certificate from the Day National Level Conference on Innovations in Electronics, Communication Systems and Information Technology (NCIECT-24).',
    photos: ['/evidence/nciect-2024-paper.jpg'],
  },
  {
    title: 'AARAM 2024 Participation',
    issuer: 'Karpagam Institute of Technology',
    date: '21–22 Mar 2024',
    detail: 'Certificate of participation in an AARAM 2024 event held as part of the National Level Techno & Cultural Fest.',
    photos: ['/evidence/aaram-2024-participation.jpg'],
  },
  {
    title: 'Hack-A-Quest 2K24',
    issuer: 'Arjun College of Technology',
    date: '26–27 Apr 2024',
    detail: 'Certificate of participation in the Ultimate 24 Hours Hackathon Battle, Hack-A-Quest 2K24.',
    photos: ['/evidence/hack-a-quest-2024.jpg'],
  },
  {
    title: 'CONVERGENCE 2K24 Paper Presentation',
    issuer: 'Nehru Institute of Technology',
    date: '15 Mar 2024',
    detail: 'Certificate of participation in a paper presentation at the National Level Technical Symposium CONVERGENCE 2K24.',
    photos: ['/evidence/convergence-2024-paper.jpg'],
  },
  {
    title: 'Gateway Software Solutions Training Record',
    issuer: 'Gateway Software Solutions',
    date: '06–22 Feb 2025',
    detail: 'Workshop, in-plant training, or internship record from Gateway Software Solutions for the listed period.',
    photos: ['/evidence/gateway-training-feb-2025.jpg', '/evidence/gateway-training-feb-2025-alt.jpg'],
  },
  {
    title: 'CONVERGENCE 2K25 Paper Presentation',
    issuer: 'Nehru Institute of Technology',
    date: '14 Mar 2025',
    detail: 'Certificate of participation in a paper presentation at the National Level Technical Symposium CONVERGENCE 2K25.',
    photos: ['/evidence/convergence-2025-paper.jpg'],
  },
  {
    title: 'TechInfest Participation',
    issuer: 'Akshaya College of Engineering and Technology',
    date: '28 Mar 2024',
    detail: 'Certificate of participation in the TechInfest National Level Technical Symposium, including a paper presentation.',
    photos: ['/evidence/akshaya-tech-infest.jpg'],
  },
  {
    title: 'AARAM 2024 — EDIT EXPO',
    issuer: 'Karpagam Institute of Technology',
    date: '21–22 Mar 2024',
    detail: 'Certificate of participation in EDIT EXPO during the AARAM National Level Techno & Cultural Fest.',
    photos: ['/evidence/aaram-edit-expo.jpg'],
  },
  {
    title: 'IoT and UX Design Internship',
    issuer: 'Arjun College of Technology',
    date: '11–30 Sep 2023',
    detail: 'Certificate of internship for the IoT and UX Design internship program.',
    photos: ['/evidence/arjun-internship-iot-ux.jpg'],
  },
];

const tracks = [
  { name: 'AI & data' as Lane, icon: BrainCircuit, title: 'Models, evidence, and useful questions', copy: 'A learning track built from generative AI, deep learning, and statistics foundations.', items: ['Explore Generative AI', 'Deep Learning Onramp', 'Statistics Onramp'] },
  { name: 'Systems' as Lane, icon: Network, title: 'The stack around the idea', copy: 'Understanding data stores and the security fundamentals that make systems trustworthy.', items: ['MongoDB and AI Fundamentals - ICT Academy Learnathon 2025', 'Describe basic cybersecurity threats, attacks, and mitigations'] },
  { name: 'Automation' as Lane, icon: Code2, title: 'Repeatable work, made legible', copy: 'A practical introduction to designing workflows with a clear human outcome.', items: ['Certified Essentials Automation Professional'] },
  { name: 'Design' as Lane, icon: Layers3, title: 'Technical curiosity with a visual lens', copy: 'Exploring how tools such as BIM and Copilot can support creative problem-solving.', items: ['Introduction to BIM for the AECO industry', 'Design a dream destination using Microsoft Copilot'] },
];

const skills = ['Generative AI', 'Deep Learning', 'Statistics', 'MongoDB', 'Cybersecurity fundamentals', 'Automation workflows', 'BIM foundations', 'Microsoft Copilot'];
const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'Projects', id: 'projects' },
  { label: 'About', id: 'about' },
];

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLane, setActiveLane] = useState<'All' | Lane>('All');
  const [activeTrack, setActiveTrack] = useState<Lane>('AI & data');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id)),
      { rootMargin: '-25% 0px -60% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const filteredCredentials = useMemo(
    () => activeLane === 'All' ? credentials : credentials.filter((credential) => credential.lane === activeLane),
    [activeLane],
  );

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  const selectedTrack = tracks.find((track) => track.name === activeTrack) ?? tracks[0];
  const TrackIcon = selectedTrack.icon;

  return (
    <main className="portfolio-shell">
      <div className="browser-frame">
        <div className="browser-bar" aria-hidden="true">
          <div className="browser-dots"><span /><span /><span /></div>
          <div className="browser-address"><b>dharsudhan.dev</b><span>⌕</span></div>
          <div className="browser-tools"><ArrowRight /><span>+</span><span>⌗</span></div>
        </div>

        <header className="site-header">
          <button className="brand" onClick={() => scrollTo('home')} aria-label="Back to Dharsudhan home" data-testid="button-brand">Dharsudhan<span>.</span></button>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => scrollTo(item.id)}
                data-testid={`button-nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <button className="header-mark" onClick={() => scrollTo('about')} aria-label="Open about section" data-testid="button-header-about"><CircleHelp size={14} /></button>
          <button className="mobile-menu-button" onClick={() => setMobileOpen(true)} aria-label="Open navigation" data-testid="button-open-mobile-menu"><Menu size={21} /></button>
        </header>

        {mobileOpen && (
          <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation">
            <div className="mobile-menu-panel">
              <div className="mobile-menu-top">
                <span className="brand">Dharsudhan<span>.</span></span>
                <button className="mobile-menu-close" onClick={() => setMobileOpen(false)} aria-label="Close navigation" data-testid="button-close-mobile-menu"><X size={18} /></button>
              </div>
              <div className="mobile-menu-links">
                {navItems.map((item, index) => (
                  <button key={item.id} onClick={() => scrollTo(item.id)} data-testid={`button-mobile-nav-${item.id}`}>
                    <span>0{index + 1}</span>&nbsp; {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <section id="home" className="page-section hero-section">
          <div className="hero-grid reveal">
            <div>
              <div className="hero-kicker"><i /> Dharsudhan K V / learning in public</div>
              <h1 className="hero-title">Building a<br /><em>clearer</em> way<br />through tech.</h1>
              <p className="hero-copy">I’m Dharsudhan K V. I’m developing a practical point of view across AI, data, automation, security, and the systems that connect them.</p>
              <div className="hero-actions">
                <button className="button-primary" onClick={() => scrollTo('projects')} data-testid="button-explore-tracks">Explore learning tracks <ArrowDown size={15} /></button>
                <button className="button-secondary" onClick={() => scrollTo('about')} data-testid="button-read-about">A little more about me <ArrowRight size={15} /></button>
              </div>
              <div className="hero-note"><span /> Eight learning milestones + additional academic records / 2023–2025</div>
            </div>
            <div className="hero-visual" aria-label="Dharsudhan K V visual mark" data-testid="visual-dharsudhan-mark">
              <div className="portrait-orbit">
                <div className="portrait-core"><span className="portrait-initials">DKV</span></div>
                <span className="orbit-label">CURIOUS BY DEFAULT</span>
              </div>
              <div className="visual-caption">A developing practice<br /><strong>AI · systems · design</strong></div>
            </div>
          </div>
        </section>

        <section className="intro-strip">
          <div className="intro-strip-inner">
            <span className="strip-label">The throughline</span>
            <p className="strip-copy">Certificates are not the destination. <span>They are the map</span> for making better technical questions.</p>
          </div>
        </section>

        <section id="projects" className="page-section soft-section">
          <div className="section-topline"><span>01</span><i /><span>Learning tracks</span></div>
          <h2 className="section-title">Projects,<br /><em>in progress.</em></h2>
          <p className="section-lead">A portfolio of directions rather than shipped-product claims. Each track is grounded in the certificates that currently shape my practice.</p>
          <div className="track-layout">
            <div className="track-list" role="tablist" aria-label="Learning tracks">
              {tracks.map((track, index) => {
                const Icon = track.icon;
                return (
                  <button key={track.name} className={`track-tab ${activeTrack === track.name ? 'active' : ''}`} onClick={() => setActiveTrack(track.name)} role="tab" aria-selected={activeTrack === track.name} data-testid={`button-track-${index}`}>
                    <span>{String(index + 1).padStart(2, '0')}</span><Icon size={15} />{track.name}<span>{track.items.length}</span>
                  </button>
                );
              })}
            </div>
            <div className="track-panel" role="tabpanel">
              <div className="track-card">
                <span className="track-index">0{tracks.findIndex((track) => track.name === selectedTrack.name) + 1}</span>
                <div><h3>{selectedTrack.title}</h3><p>{selectedTrack.copy}</p></div>
                <TrackIcon size={22} color="#b889ff" />
              </div>
              {selectedTrack.items.map((item, index) => (
                <div className="track-card" key={item} data-testid={`track-item-${index}`}>
                  <span className="track-index">—</span>
                  <div><h3>{item}</h3><p>Evidence in the verified milestones below, retained as a learning reference rather than presented as a completed project.</p></div>
                  <span className="track-evidence">EVIDENCE</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="page-section evidence-section" aria-labelledby="evidence-heading">
          <div className="section-topline"><span>02</span><i /><span>Verified milestones</span></div>
          <div className="evidence-header">
            <h2 id="evidence-heading" className="section-title">Proof,<br /><em>not adjectives.</em></h2>
            <div className="evidence-summary"><FileCheck2 size={19} /><p>Eight verified learning milestones, plus the supporting internship and participation records shown below.</p></div>
          </div>
          <div className="filter-row" role="tablist" aria-label="Filter certificate evidence">
            {(['All', ...tracks.map((track) => track.name)] as const).map((lane) => (
              <button key={lane} className={activeLane === lane ? 'active' : ''} onClick={() => setActiveLane(lane)} role="tab" aria-selected={activeLane === lane} data-testid={`button-filter-${lane.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
                {lane}<span>{lane === 'All' ? credentials.length : credentials.filter((credential) => credential.lane === lane).length}</span>
              </button>
            ))}
          </div>
          <div className="credential-list">
            {filteredCredentials.map((credential, index) => {
              const open = expanded === credential.title;
              return (
                <div className={`credential-row ${open ? 'open' : ''}`} key={credential.title}>
                  <button className="credential-main" onClick={() => setExpanded(open ? null : credential.title)} aria-expanded={open} data-testid={`button-expand-credential-${index}`}>
                    <span className="credential-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="credential-title">{credential.title}</span>
                    <span className="credential-issuer">{credential.issuer}</span>
                    <span className="credential-date">{credential.date}</span>
                    <ChevronDown className="credential-chevron" size={17} />
                  </button>
                  <div className="credential-detail">
                    <span />
                    <p>{credential.detail}</p>
                    <span className="verified"><BadgeCheck size={14} /> Certificate evidence</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="evidence-foot"><i /> Titles and issuers transcribed from the original certificates.</div>
          <div className="additional-evidence">
            <div className="additional-heading">
              <div>
                <span className="additional-kicker">Additional record names</span>
                <h3>Internships, papers,<br /><em>and participation.</em></h3>
              </div>
              <p>Names transcribed from the uploaded records. They show participation and learning activity, not employment or shipped-product claims.</p>
            </div>
            <div className="evidence-gallery">
              {additionalEvidence.map((item, index) => (
                <div className="evidence-name-card" key={item.title} data-testid={`evidence-record-${index}`}>
                  <span className="evidence-name-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="evidence-name-copy">
                    <strong>{item.title}</strong>
                    <span>{item.issuer}</span>
                  </span>
                  <span className="evidence-name-date">{item.date}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="page-section about-section">
          <div className="section-topline"><span>03</span><i /><span>About Dharsudhan</span></div>
          <h2 className="section-title">A wide lens,<br /><em>one honest start.</em></h2>
          <div className="about-grid">
            <p className="about-statement">I’m collecting the vocabulary to make technical ideas more useful, more legible, and more human-sized.</p>
            <div className="about-body">
              <p>My current learning sits at the intersection of AI, data, automation, cybersecurity, and design. I’m early in the practice, and I prefer to show the trail clearly: what I have studied, who verified it, and where it leads next.</p>
              <p>These milestones are learning evidence, not a substitute for experience I have not claimed. The interesting work is turning a broad curiosity into dependable habits.</p>
              <div className="skills-wrap">
                <h3 className="mini-heading">Skills / current vocabulary</h3>
                <div className="skill-pills">
                  {skills.map((skill) => <span className="skill-pill" key={skill}><Sparkles size={11} />{skill}</span>)}
                </div>
              </div>
            </div>
          </div>

          <div className="experience-box">
            <div className="experience-head"><strong>Experience / learning record</strong><span>Certificate-backed</span></div>
            <div className="experience-row">
              <h3>September 2025</h3>
              <p>Completed verified learning milestones across Microsoft Learn, MathWorks Training Services, ICT Academy & MongoDB, Automation Anywhere, and Autodesk, with additional internship and participation records from 2023–2025.</p>
            </div>
            <div className="experience-row">
              <h3>What comes next</h3>
              <p>Continue exploring how these foundations connect: from model concepts and statistics to data systems, workflow automation, security awareness, and creative tooling.</p>
            </div>
          </div>
        </section>

        <footer className="footer">
          <span><strong>Dharsudhan K V</strong> / a living record of learning</span>
          <span>AI · systems · design</span>
          <span><ExternalLink size={12} /> open to thoughtful questions</span>
        </footer>
      </div>
    </main>
  );
}

export default App;