import ThemeToggle from '../components/ThemeToggle';
import { dictionaries } from '../i18n';
import type { Lang } from '../types';
import './home.css';

const linkedin = 'https://www.linkedin.com/in/markus-mikalsen/';
const github = 'https://github.com/Headshotsplz';
const cv = '/cv/Markus-Mikalsen-CV.pdf';

function Tags({ items }: { items: string[] }) {
  return <ul className="flex flex-wrap gap-2">{items.map(item =>
    <li key={item} className="rounded-md bg-sky-500/10 px-3 py-1 text-sm">{item}</li>
  )}</ul>;
}

export default function Home({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  const en = lang === 'en';
  const tr = (no: string, english: string) => en ? english : no;
  const prefix = en ? '/en' : '';
  const volleyball = prefix + '/volleyball/';
  const ntnui = prefix + '/ntnui/';
  const projects = tr('Prosjekter', 'Projects');
  const experience = tr('Erfaring', 'Experience');
  const education = tr('Utdanning', 'Education');
  const contact = tr('Kontakt', 'Contact');
  const jobs = [
    ['2026', 'Firda Media', tr('Sommerjournalist', 'Summer journalist'),
      tr('Fant saker, intervjuet kilder og tok bilder til nett- og papiravisen i Sunnfjord.',
        'Reported stories in Sunnfjord, interviewed sources and took photos for print and online publication.')],
    ['2026–', 'NTNUI Volleyball', tr('Ansvarlig for sosiale medier og nettside', 'Social media and website coordinator'),
      tr('Vedlikeholder nettsiden og markedsfører kamper og arrangementer i sosiale medier.',
        'Maintain the club website and promote matches and events on social media.')],
    ['2024–', 'NTNUI Volleyball', tr('Volleyballtrener', 'Volleyball coach'),
      tr('Trener damelag i 1. og 2. divisjon. Ledet førstedivisjonslaget til tredjeplass i 2024/25.',
        'Coach women’s teams in the first and second divisions. Led the first division team to third place in 2024/25.')],
    ['2024 & 2025', 'Helse Førde', tr('Renholder', 'Summer cleaner'),
      tr('Utførte renhold av pasientrom og fellesarealer etter sykehusets smittevernrutiner.',
        'Cleaned patient rooms and shared spaces following hospital infection control procedures.')],
    ['2023', 'Thon Hotels Førde', tr('Resepsjonist', 'Receptionist'),
      tr('Håndterte bestillinger, inn- og utsjekk og fulgte opp gjester.',
        'Handled reservations, check-ins, check-outs and guest enquiries.')],
  ];

  return <div className="portfolio" id="top">
    <div className="mast">
      <header className="wrap flex flex-wrap items-center gap-4 py-5">
        <a href="#top" className="wordmark" aria-label="Markus Mikalsen">MM<span>.</span></a>
        <nav className="flex gap-x-6 gap-y-3 flex-wrap text-sm font-medium">
          <a href="#projects">{projects}</a><a href="#experience">{experience}</a>
          <a href="#studies">{education}</a><a href={volleyball}>Volleyball</a>
          <a href={ntnui}>NTNUI</a><a href="#contact">{contact}</a>
        </nav>
        <div className="ml-auto flex items-center gap-4 text-sm">
          <a href={en ? '/' : '/en/'} hrefLang={t.langSwitch.lang} lang={t.langSwitch.lang}>{t.langSwitch.label}</a>
          <ThemeToggle t={t.theme}/>
        </div>
      </header>
      <section className="wrap intro" id="about">
        <div>
          <p className="eyebrow flex items-center gap-2">
            <svg width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M20 10q0 4-8 12Q4 14 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>
            </svg>Trondheim, {tr('Norge','Norway')}
          </p>
          <h1>Markus Mikalsen<span>.</span></h1>
          <p className="role">{tr('Cybersikkerhet og datakommunikasjon','Cybersecurity and Data Communication')} · NTNU</p>
          <p className="bio">{tr(
            'Jeg tar en master ved NTNU og liker å bygge sikre webløsninger. På volleyballbanen er jeg både spiller og trener. Her har jeg samlet det jeg jobber med, fra nettsikkerhet til klubbens nettside.',
            'I’m a master’s student at NTNU who enjoys building secure web applications. I also play and coach volleyball. Here you’ll find my work, from web security to the NTNUI Volleyball website.')}</p>
          <div className="actions flex flex-wrap items-center gap-5 mt-8 font-semibold text-sm">
            <a className="download" href={cv} download>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>
              </svg>{tr('Last ned CV','Download CV')} <small>PDF · EN</small>
            </a>
            <a href={linkedin}>LinkedIn ↗︎</a><a href={github}>GitHub ↗︎</a>
          </div>
        </div>
        <div className="orbit"><div><img src="/images/markus.webp" alt="Markus Mikalsen" width="400" height="400"/></div></div>
      </section>
    </div>

    <main className="wrap">
      <section id="projects">
        <h2>{tr('Utvalgte prosjekter','Selected projects')}</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <article>
            <svg className="symbol" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M6 6.5h2m2 0h2M9 9v11"/>
            </svg>
            <h3>NTNUI Volleyball</h3>
            <p>{tr('Jeg utvikler og vedlikeholder volleyballntnui.no. Her kan studenter finne et lag som passer nivået deres, sjekke treningstider og se hvordan de blir med i klubben.',
              'I develop and maintain volleyballntnui.no, where students can find a team at their level, check training times and learn how to join the club.')}</p>
            <Tags items={['JavaScript','Node.js','Vercel']}/>
            <div className="mt-6"><a href="https://www.volleyballntnui.no/">{tr('Besøk klubbens nettside','Visit the club website')} ↗︎</a></div>
          </article>
          <article>
            <svg className="symbol" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6"/></svg>
            <h3>{tr('Sikkerhet på mmikalsen.no','Security on mmikalsen.no')}</h3>
            <p>{tr('Jeg har satt opp nettsiden slik at nettleseren bare laster skript, bilder og data fra mitt eget domene.',
              'I configured this site so the browser only loads scripts, images and data from my domain.')}</p>
            <Tags items={['CSP','HSTS','Vercel']}/>
            <details className="mt-6"><summary>{tr('Slik fungerer det','How it works')}</summary>
              <p>{tr('En serverfunksjon henter statistikk fra NVBF på vegne av nettleseren. Det gjør at jeg kan begrense eksterne tilkoblinger med Content Security Policy. Jeg fjerner også metadata fra bilder før publisering.',
                'A server function retrieves NVBF statistics on behalf of the browser. This lets me restrict external connections using Content Security Policy. I also remove image metadata before publication.')}</p>
            </details>
          </article>
        </div>
      </section>
      <section id="experience" className="split">
        <h2>{tr('Erfaring og verv','Work and volunteering')}</h2>
        <ol>{jobs.map(([dates, company, title, description]) =>
          <li key={title}><div className="eyebrow">{dates} · {company}</div>
            <h3>{title}</h3><p>{description}</p></li>
        )}</ol>
      </section>
      <section id="studies" className="split">
        <h2>{tr('Utdanning og kompetanse','Education and skills')}</h2>
        <div><div className="eyebrow">2024–2029 · NTNU</div>
          <h3>{tr('Master i cybersikkerhet og datakommunikasjon','MSc in Cybersecurity and Data Communication')}</h3>
          <p>{tr('På studiet jobber jeg med datanettverk, IT-sikkerhet og risikovurdering. Jeg regner med å fullføre i 2029.',
            'My studies focus on computer networks, cybersecurity and risk assessment. I expect to graduate in 2029.')}</p>
          <Tags items={['Python','JavaScript','TypeScript','SQL','Wireshark','Azure']}/>
        </div>
      </section>
      <section id="hobbies" className="sport">
        <img src="/images/volleyball-serve.jpg" loading="lazy" alt={t.vb.photoAlt}/>
        <div><h2>{tr('Fra Førde til NTNUI','From Førde to NTNUI')}</h2>
          <p>{tr('På over ti år som volleyballspiller har jeg vunnet tre kongepokaler og to seriegull med Førde. Etter to sesonger i OSI spiller jeg nå for NTNUI i Trondheim.',
            'In over ten years of volleyball, I’ve won three Norwegian Cups and two league titles with Førde. After two seasons with OSI, I now play for NTNUI in Trondheim.')}</p>
          <a href={volleyball}>{tr('Se lag og resultater','Explore teams and results')} →</a></div>
      </section>
    </main>
    <footer className="mast" id="contact"><div className="wrap flex flex-wrap items-center gap-6 py-12">
      <h2 className="mr-auto">{tr('Ta kontakt','Get in touch')}</h2>
      <a href={linkedin}>LinkedIn ↗︎</a><a href={github}>GitHub ↗︎</a><a href={cv}>CV (PDF) ↗︎</a>
      <a href="#top">{tr('Til toppen','Back to top')} ↑</a>
    </div></footer>
  </div>;
}
