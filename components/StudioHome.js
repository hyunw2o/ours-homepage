import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import HeaderMenuControls from './HeaderMenuControls'
import s from './StudioHome.module.css'

const WAVE = Array.from({ length: 34 }, (_, i) => ({
  height: `${(18 + Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)) * 80).toFixed(1)}%`,
  animationDelay: `${(-i * 0.13).toFixed(2)}s`,
}))

function SmartLink({ href, children, ...rest }) {
  return href.startsWith('/') ? <Link href={href} {...rest}>{children}</Link> : <a href={href} {...rest}>{children}</a>
}

function Features({ items }) {
  return (
    <ul className={s.features}>
      {items.map(([title, body]) => <li key={title}><b>{title}</b>{body}</li>)}
    </ul>
  )
}

function Buttons({ links = [], pending }) {
  return (
    <div className={s.buttons}>
      {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
      {pending ? <span>{pending}</span> : null}
    </div>
  )
}

function Note({ note, large = false }) {
  return (
    <div className={`${s.note} ${large ? s.noteLarge : ''}`}>
      <b>{note.title}</b>
      <dl>
        {note.rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
      </dl>
    </div>
  )
}

function Timeline({ captions, large = false }) {
  return (
    <div className={`${s.timeline} ${large ? s.timelineLarge : ''}`}>
      <div className={s.clips}><span style={{ flex: 3 }} /><span style={{ flex: 2 }} /><span style={{ flex: 4 }} /></div>
      <div className={s.captions}>
        <span style={{ flex: 2 }}>{captions[0]}</span><span style={{ flex: 3 }}>{captions[1]}</span><span style={{ flex: 2 }}>{captions[2]}</span>
      </div>
      <div className={s.audio}><span /></div>
      <i className={s.playhead} />
    </div>
  )
}

export default function StudioHome({ content: t, darkMode, setDarkMode, uiTheme, setUiTheme, uiThemeMode, setUiThemeMode }) {
  const [night, setNight] = useState(false)
  const { mallog24, routeKing, ourcut } = t

  return (
    <div className={s.page} lang={t.locale === 'en' ? 'en' : 'ko'}>
      <Head>
        <title>{t.title}</title>
        <meta name="description" content={t.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={t.title} />
        <meta property="og:description" content={t.description} />
        <meta property="og:type" content="website" />
        <link rel="preload" as="image" href={t.images.bus} />
      </Head>

      <header className={s.header}>
        <div className={`${s.inner} ${s.headerRow}`}>
          <Link href={t.home} className={s.mark}>OURS</Link>
          <HeaderMenuControls
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            uiTheme={uiTheme}
            setUiTheme={setUiTheme}
            uiThemeMode={uiThemeMode}
            setUiThemeMode={setUiThemeMode}
            locale={t.locale}
            krHref="/"
            enHref="/en"
            navItems={t.nav}
          />
        </div>
      </header>

      <main>
        <div className={`${s.inner} ${s.hero}`}>
          <h1>{t.headline[0]}<br />{t.headline[1]}</h1>
          <p>{t.intro}</p>
        </div>

        <div className={s.trio}>
          <a href="#mallog24" className={s.navy}>
            <div className={s.art} aria-hidden="true">
              <div className={s.wave}>{WAVE.map((style, i) => <i key={i} style={style} />)}</div>
              <Note note={mallog24.note} />
            </div>
            <div className={s.caption}><h2>{mallog24.name}</h2><p>{mallog24.short}</p></div>
          </a>
          <a href="#route-king" className={s.bus} style={{ backgroundImage: `url(${t.images.bus})` }}>
            <div className={s.caption}><h2>{routeKing.name}</h2><p>{routeKing.short}</p></div>
          </a>
          <a href="#ourcut" className={s.coal}>
            <div className={s.art} aria-hidden="true">
              <Timeline captions={ourcut.captions} />
              <p className={s.spoken}>{ourcut.captions[1]}</p>
            </div>
            <div className={s.caption}><h2>{ourcut.name}</h2><p>{ourcut.short}</p></div>
          </a>
        </div>

        <section id="mallog24" className={`${s.product} ${s.sky}`}>
          <div className={`${s.inner} ${s.grid}`}>
            <div>
              <h2>{mallog24.name}</h2>
              <h3>{mallog24.tagline}</h3>
              <p className={s.lead}>{mallog24.lead}</p>
              <Features items={mallog24.features} />
              <Buttons links={mallog24.links} />
              <p className={s.more}>
                {mallog24.more.map((link) => <SmartLink key={link.href} href={link.href}>{link.label}</SmartLink>)}
              </p>
            </div>
            <div>
              <p className={s.quote}>{mallog24.quote}</p>
              <Note note={mallog24.note} large />
            </div>
          </div>
        </section>

        <section id="route-king" className={`${s.product} ${s.grass}`}>
          <div className={`${s.inner} ${s.grid} ${s.gridEven}`}>
            <div>
              <h2>{routeKing.name}</h2>
              <h3>{routeKing.tagline}</h3>
              <p className={s.lead}>{routeKing.lead}</p>
              <Buttons links={routeKing.links} pending={routeKing.pending} />
            </div>
            <Features items={routeKing.features} />
          </div>
          <div className={s.city}>
            <Image src={t.images.city} alt={routeKing.dayAlt} fill sizes="100vw" />
            <Image src={t.images.night} alt="" fill sizes="100vw" className={night ? s.nightOn : s.nightOff} />
            <button type="button" onClick={() => setNight((current) => !current)}>
              {night ? routeKing.toDay : routeKing.toNight}
            </button>
          </div>
        </section>

        <section id="ourcut" className={`${s.product} ${s.coal}`}>
          <div className={`${s.inner} ${s.grid}`}>
            <div>
              <div className={s.titleRow}>
                <Image src="/studio/ourcut-icon.png" alt="" width={72} height={72} />
                <h2>{ourcut.name}</h2>
              </div>
              <h3>{ourcut.tagline}</h3>
              <p className={s.lead}>{ourcut.lead}</p>
              <Features items={ourcut.features} />
              <Buttons links={ourcut.links} />
              <div className={s.hint}>{ourcut.hint.map((line) => <p key={line}>{line}</p>)}</div>
            </div>
            <div aria-hidden="true">
              <p className={s.screen}>{ourcut.captions[1]}</p>
              <Timeline captions={ourcut.captions} large />
            </div>
          </div>
        </section>

        <section id="about" className={s.product}>
          <div className={`${s.inner} ${s.grid} ${s.about}`}>
            <h2>{t.about.title}</h2>
            <div>
              {t.about.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <Buttons links={[{ label: t.about.contact, href: t.contactHref }]} />
            </div>
          </div>
        </section>

        <section id="get" className={`${s.inner} ${s.get}`}>
          <h2>{t.getTitle}</h2>
          {[mallog24, routeKing, ourcut].map((product) => (
            <div key={product.name} className={s.row}>
              <b>{product.name}</b>
              <span>{product.platforms}</span>
              <div>
                {product.links
                  ? product.links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)
                  : product.soon}
              </div>
            </div>
          ))}
        </section>
      </main>

      <footer className={`${s.inner} ${s.footer}`}>
        <nav aria-label={t.locale === 'en' ? 'Policies and support' : '정책과 고객지원'}>
          {t.footerLinks.map((link) => <a key={link.label} href={link.href}>{link.label}</a>)}
        </nav>
        <ul>{t.business.map((item) => <li key={item}>{item}</li>)}</ul>
        <p>{t.exampleNote}</p>
        <p>Copyright 2026. OURS All rights reserved.</p>
      </footer>
    </div>
  )
}
