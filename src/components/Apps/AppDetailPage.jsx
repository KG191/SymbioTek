import { useParams, Link } from 'react-router-dom'
import { useEffect, useRef, useState, memo } from 'react'
import { motion } from 'framer-motion'
import { StackedCarousel, ResponsiveContainer } from 'react-stacked-center-carousel'
import { apps } from './Apps'
import { workApps } from '../WorkApps/WorkApps'
import { board } from '../FutureIsHere/FutureIsHere'

// Screenshots for Kidz app
const kidzScreenshots = [
  { src: '/assets/kidz-screenshots/Landing Page iPhone.png', alt: 'Landing Page' },
  { src: '/assets/kidz-screenshots/Story Display English US iPhone.png', alt: 'Story in English' },
  { src: '/assets/kidz-screenshots/Story Display French iPhone.png', alt: 'Story in French' },
  { src: '/assets/kidz-screenshots/Story Display German iPhone.png', alt: 'Story in German' },
  { src: '/assets/kidz-screenshots/Story Display Hindi iPhone.png', alt: 'Story in Hindi' },
  { src: '/assets/kidz-screenshots/Library View iPhone.png', alt: 'Story Library' },
  { src: '/assets/kidz-screenshots/Settings View_iPhone_top.png', alt: 'Settings' },
  { src: '/assets/kidz-screenshots/Settings Language Selection_iPhone_top.png', alt: 'Language Selection' },
]

// Screenshots for Forava app with festival dates (month, day)
// Dates are approximate and may vary by year for lunar calendar festivals
const foravaFestivalScreenshots = [
  { src: '/assets/forava-screenshots/Chinese New Year Icon Carousel.png', alt: 'Chinese New Year', month: 1, day: 29 },
  { src: '/assets/forava-screenshots/Holi Icon Carousel.png', alt: 'Holi', month: 3, day: 14 },
  { src: '/assets/forava-screenshots/Easter Icon Carousel.png', alt: 'Easter', month: 4, day: 20 },
  { src: '/assets/forava-screenshots/Vesak Day Icon Carousel.png', alt: 'Vesak Day', month: 5, day: 12 },
  { src: '/assets/forava-screenshots/Eid Al Adha Simulator Screenshot - iPhone 6.5" Display_AppStore Connect - 2025-12-07 at 15.57.27.png', alt: 'Eid Al Adha', month: 6, day: 7 },
  { src: '/assets/forava-screenshots/Raksha Bandan icon carousel.png', alt: 'Raksha Bandhan', month: 8, day: 9 },
  { src: '/assets/forava-screenshots/Mid Autumn Festival Icon Carousel.png', alt: 'Mid Autumn Festival', month: 9, day: 17 },
  { src: '/assets/forava-screenshots/Rosh Hashanah Icon Carousel.png', alt: 'Rosh Hashanah', month: 9, day: 23 },
  { src: '/assets/forava-screenshots/Diwali Icon Carousel.png', alt: 'Diwali', month: 10, day: 20 },
  { src: '/assets/forava-screenshots/Hannukhah icon carousel.png', alt: 'Hanukkah', month: 12, day: 14 },
  { src: '/assets/forava-screenshots/Christmas Icon Carousel.png', alt: 'Christmas', month: 12, day: 25 },
]

// Non-festival Forava screenshots (shown after festivals)
const foravaOtherScreenshots = [
  { src: '/assets/forava-screenshots/Culture selection.png', alt: 'Culture Selection' },
  { src: '/assets/forava-screenshots/Anniversary Simulator Screenshot - iPhone 6.5" Display_AppStore Connect - 2025-12-07 at 15.57.20.png', alt: 'Anniversary' },
  { src: '/assets/forava-screenshots/Beauty & cosmetics gift voucher.png', alt: 'Gift Voucher' },
  { src: '/assets/forava-screenshots/Settings.png', alt: 'Settings' },
]

// Screenshots for Wendy app
const wendyScreenshots = [
  { src: '/assets/wendy-screenshots/Landing page.png', alt: 'Landing Page' },
  { src: '/assets/wendy-screenshots/Welcome page.png', alt: 'Welcome' },
  { src: '/assets/wendy-screenshots/About Wendy.png', alt: 'About Wendy' },
  { src: '/assets/wendy-screenshots/Conversation promotion.png', alt: 'Conversation' },
  { src: '/assets/wendy-screenshots/Settings top dark mode.png', alt: 'Settings' },
  { src: '/assets/wendy-screenshots/Setting bottom dark mode.png', alt: 'Settings (continued)' },
]

// Screenshots for WeatherNavigator app
const weatherNavigatorScreenshots = [
  { src: '/assets/weathernavigator-screenshots/1_IMG_1226.PNG', alt: 'Route with weather overlay' },
  { src: '/assets/weathernavigator-screenshots/2_IMG_1227.PNG', alt: 'Skye AI briefing' },
  { src: '/assets/weathernavigator-screenshots/3_IMG_1228.PNG', alt: 'Weather layers' },
  { src: '/assets/weathernavigator-screenshots/4_IMG_1230.PNG', alt: 'Live precipitation radar' },
  { src: '/assets/weathernavigator-screenshots/5_IMG_1231.PNG', alt: 'Turn-by-turn navigation' },
  { src: '/assets/weathernavigator-screenshots/6_IMG_1232.PNG', alt: 'Weather annotations along route' },
  { src: '/assets/weathernavigator-screenshots/7_IMG_1233.PNG', alt: 'CarPlay support' },
  { src: '/assets/weathernavigator-screenshots/8_IMG_1236.PNG', alt: 'Settings and customisation' },
]

// Screenshots for OptiSense app
const optisenseScreenshots = [
  { src: '/assets/optisense-screenshots/01-intelligence-dashboard.jpg', alt: 'OptiSense dashboard with sample physiological and metabolic data' },
  { src: '/assets/optisense-screenshots/02-glucose-patterns.jpg', alt: 'Example glucose response after breakfast with walking markers' },
  { src: '/assets/optisense-screenshots/03-meal-response.jpg', alt: 'Two example breakfast glucose curves and recorded walking periods' },
  { src: '/assets/optisense-screenshots/04-nutrition-insights.jpg', alt: 'Meal Insights showing estimated glycaemic load and index for four sample meals' },
  { src: '/assets/optisense-screenshots/05-nutrition-goals.jpg', alt: 'Nutrition dashboard with example energy, protein, carbohydrate and fat goals' },
  { src: '/assets/optisense-screenshots/06-physiological-metrics.jpg', alt: 'Physiological trends showing an example resting heart rate chart' }
]

// Screenshots for Safety Signage Audit trial page
const safetySignageScreenshots = [
  { src: '/assets/safety-signage/app-cover.jpg', alt: 'Safety Signage Audit' },
  { src: '/assets/safety-signage/dashboard.jpg', alt: 'Dashboard' },
  { src: '/assets/safety-signage/new-audit.jpg', alt: 'New Audit' },
  { src: '/assets/safety-signage/context-photo.jpg', alt: 'Wide-Angle Context Photo' },
  { src: '/assets/safety-signage/closeup-photo.jpg', alt: 'Sign Close-up Photo' },
  { src: '/assets/safety-signage/ai-report.jpg', alt: 'AI-Generated Compliance Report' },
  { src: '/assets/safety-signage/compliance-checklist.jpg', alt: 'Compliance Checklist' },
  { src: '/assets/safety-signage/report-generated.jpg', alt: 'Report Generated' },
  { src: '/assets/safety-signage/gap-analysis.jpg', alt: 'Gap Analysis & Recommendations' },
  { src: '/assets/safety-signage/recommendations.jpg', alt: 'Recommendations & Export' },
]

// Get Forava screenshots ordered by closest upcoming festival
function getForavaScreenshotsOrdered() {
  const now = new Date()
  const currentMonth = now.getMonth() + 1 // 1-12
  const currentDay = now.getDate()

  // Calculate days until each festival (considering year wrap)
  const festivalsWithDays = foravaFestivalScreenshots.map(festival => {
    let daysUntil
    const festivalDayOfYear = (festival.month - 1) * 30.44 + festival.day // Approximate
    const currentDayOfYear = (currentMonth - 1) * 30.44 + currentDay

    if (festivalDayOfYear >= currentDayOfYear) {
      daysUntil = festivalDayOfYear - currentDayOfYear
    } else {
      // Festival has passed this year, calculate days until next year
      daysUntil = (365 - currentDayOfYear) + festivalDayOfYear
    }

    return { ...festival, daysUntil }
  })

  // Sort by days until festival (closest first)
  const sortedFestivals = [...festivalsWithDays].sort((a, b) => a.daysUntil - b.daysUntil)

  // Return sorted festivals followed by other screenshots
  return [...sortedFestivals, ...foravaOtherScreenshots]
}

// Helper function to get screenshots for an app
function getScreenshotsForApp(appId) {
  switch (appId) {
    case 'kidz':
      return kidzScreenshots
    case 'forava':
      return getForavaScreenshotsOrdered()
    case 'wendy':
      return wendyScreenshots
    case 'optisense':
      return optisenseScreenshots
    case 'safety-signage-audit':
      return safetySignageScreenshots
    case 'weathernavigator':
      return weatherNavigatorScreenshots
    default:
      return null
  }
}

// Advisor slide for the Board roster carousel. Off-centre slides show only the
// portrait; the centred slide adds the name + title strip below.
const AdvisorSlide = memo(function AdvisorSlide(props) {
  const { data, dataIndex, isCenterSlide } = props
  const advisor = data[dataIndex]
  return (
    <div
      draggable={false}
      style={{
        width: '100%',
        height: 460,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        userSelect: 'none',
        willChange: 'transform',
        transform: 'translateZ(0)'
      }}
    >
      <div
        style={{
          width: '100%',
          aspectRatio: '1 / 1',
          maxHeight: 380,
          overflow: 'hidden',
          borderRadius: 12,
          border: '1px solid rgba(212, 169, 66, 0.35)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
          background: advisor.accent_color ? `${advisor.accent_color}33` : '#2a241833'
        }}
      >
        <img
          src={advisor.avatar_url}
          alt={advisor.name}
          draggable={false}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      {isCenterSlide && (
        <div style={{ marginTop: 16, textAlign: 'center' }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#f5e6b8' }}>{advisor.name}</div>
          <div style={{ marginTop: 4, fontSize: 12, fontWeight: 600, color: '#d4a942', letterSpacing: 0.3 }}>
            {advisor.title} · {advisor.era}
          </div>
        </div>
      )}
    </div>
  )
})

// Screenshot slide component for carousel
const ScreenshotSlide = memo(function ScreenshotSlide(props) {
  const { data, dataIndex } = props
  return (
    <div
      className="screenshot-slide"
      draggable={false}
      style={{
        width: '100%',
        height: 500,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <img
        src={data[dataIndex].src}
        alt={data[dataIndex].alt}
        draggable={false}
        style={{
          maxHeight: '100%',
          maxWidth: '100%',
          objectFit: 'contain',
          borderRadius: 24,
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)'
        }}
      />
    </div>
  )
})

// Parse fullDescription into sections based on UPPERCASE HEADERS
function parseDescriptionSections(fullDescription) {
  if (!fullDescription) return []

  const lines = fullDescription.split('\n')
  const sections = []
  let currentSection = null
  let introContent = []

  for (const line of lines) {
    // Check if line is an uppercase header (contains mostly uppercase letters and common chars)
    const isHeader = /^[A-Z][A-Z\s&()0-9\-:]+$/.test(line.trim()) && line.trim().length > 2

    if (isHeader) {
      // Save previous section
      if (currentSection) {
        sections.push(currentSection)
      } else if (introContent.length > 0) {
        // Save intro content as first section
        sections.push({
          title: null,
          content: introContent.join('\n').trim()
        })
      }

      // Start new section
      currentSection = {
        title: line.trim(),
        content: ''
      }
    } else if (currentSection) {
      currentSection.content += line + '\n'
    } else {
      introContent.push(line)
    }
  }

  // Don't forget the last section
  if (currentSection) {
    currentSection.content = currentSection.content.trim()
    sections.push(currentSection)
  } else if (introContent.length > 0 && sections.length === 0) {
    sections.push({
      title: null,
      content: introContent.join('\n').trim()
    })
  }

  return sections
}

// Format content with proper bullet styling
function formatContent(content) {
  return content.split('\n').map((line, idx) => {
    const trimmed = line.trim()
    if (trimmed.startsWith('•') || trimmed.startsWith('→')) {
      return (
        <div key={idx} className="detail-section__bullet">
          <span className="detail-section__bullet-icon">
            {trimmed.startsWith('→') ? '→' : '•'}
          </span>
          <span>{trimmed.slice(1).trim()}</span>
        </div>
      )
    }
    if (trimmed === '') return <div key={idx} className="detail-section__spacer" />
    return <p key={idx} className="detail-section__text">{trimmed}</p>
  })
}

export default function AppDetailPage() {
  const { appId } = useParams()
  const allApps = [...apps, ...workApps, board].filter(a => !a.hidden)
  const app = allApps.find(a => a.id === appId)
  const carouselRef = useRef()
  const advisorCarouselRef = useRef()
  const [openFaq, setOpenFaq] = useState(null)

  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0)
    setOpenFaq(null)
  }, [appId])

  // Ensure carousel starts at first slide on mount
  useEffect(() => {
    if (getScreenshotsForApp(app?.id) && carouselRef.current) {
      // Small delay to ensure carousel is fully initialized
      const timer = setTimeout(() => {
        carouselRef.current?.swipeTo(0)
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [app?.id])

  if (!app) {
    return (
      <div className="detail-page">
        <div className="container">
          <div className="detail-page__header">
            <Link to="/" className="detail-page__home-btn">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Home
            </Link>
          </div>
          <h1>App not found</h1>
        </div>
      </div>
    )
  }

  const sections = parseDescriptionSections(app.fullDescription)

  return (
    <div className="detail-page">
      {/* Hero Banner */}
      <div className="detail-page__hero">
        <div className="detail-page__hero-glow" />
        <div className="container">
          <motion.div
            className="detail-page__header"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link to="/" className="detail-page__home-btn">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Home
            </Link>
          </motion.div>

          {app.comingSoon && (
            <motion.div
              className="detail-page__coming-soon-banner"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              style={{
                margin: '0 auto 24px',
                padding: '14px 22px',
                borderRadius: 14,
                textAlign: 'center',
                background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.18), rgba(56, 189, 248, 0.18))',
                border: '1px solid rgba(96, 165, 250, 0.45)',
                color: 'var(--white, #ffffff)',
                fontWeight: 600,
                letterSpacing: 0.4,
                maxWidth: 720
              }}
            >
              <div style={{ fontSize: 14, textTransform: 'uppercase', letterSpacing: 1.5, opacity: 0.85, marginBottom: 4 }}>Coming Soon</div>
              <div style={{ fontSize: 15, fontWeight: 500, opacity: 0.9 }}>
                {app.name} is in App Store review. Launching soon.
              </div>
            </motion.div>
          )}

          <motion.div
            className="detail-page__app-info"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <img
              src={app.icon}
              alt={`${app.name} icon`}
              className="detail-page__icon"
            />
            <div>
              {app.heroHeadline ? (
                <>
                  <h1 className="detail-page__title">{app.heroHeadline}{app.heroCopyright && <sup className="detail-page__copyright">&copy;{app.heroCopyright}</sup>}{app.badge && <span className="app__badge">{app.badge}</span>}</h1>
                  <p className="detail-page__subheadline">{app.heroSubheadline}</p>
                </>
              ) : (
                <>
                  <h1 className="detail-page__title">{app.name}{app.badge && <span className="app__badge">{app.badge}</span>}</h1>
                  <p className="detail-page__tagline">{app.tagline}</p>
                </>
              )}
            </div>
          </motion.div>

          {app.appStoreUrl && (
            <motion.div
              className="detail-page__actions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <a
                href={app.appStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="detail-page__app-store-btn"
              >
                <img
                  src="/assets/app-store-badge.svg"
                  alt="Download on the App Store"
                />
              </a>
            </motion.div>
          )}

          {app.webUrl && (
            <motion.div
              className="detail-page__actions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <a
                href={app.webUrl}
                target="_blank"
                rel="noreferrer"
                className="detail-page__launch-btn"
                style={app.launchButtonStyle}
              >
                Launch {app.name}
              </a>
            </motion.div>
          )}

          {app.marketingUrl && (
            <motion.div
              className="detail-page__actions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32, duration: 0.4 }}
            >
              <a
                href={app.marketingUrl}
                target="_blank"
                rel="noreferrer"
                className="detail-page__launch-btn"
                style={{
                  background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.95), rgba(56, 189, 248, 0.95))',
                  border: '1px solid rgba(96, 165, 250, 0.5)'
                }}
              >
                Check out full details
              </a>
            </motion.div>
          )}
        </div>
      </div>

      {/* Trust Bar */}
      {app.trustSignals && (
        <motion.div
          className="detail-page__trust-bar"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.4 }}
        >
          {app.trustSignals.map((signal, i) => (
            <span key={i} className="detail-page__trust-pill">{signal}</span>
          ))}
        </motion.div>
      )}

      {/* Optional product video */}
      {app.videoUrl && (
        <div className="container">
          <motion.div
            className="detail-page__video"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h2 className="detail-page__screenshots-title">{app.videoTitle || 'Demo'}</h2>
            <video
              controls
              preload="metadata"
              poster={app.videoPoster || app.icon}
              playsInline
              aria-label={app.videoTitle || `${app.name} demo`}
              aria-describedby={app.videoDescription ? `${app.id}-video-description` : undefined}
              className={`detail-page__video-player${app.portraitVideo ? ' detail-page__video-player--portrait' : ''}`}
            >
              <source src={app.videoUrl} type="video/mp4" />
              {app.videoCaptions && <track kind="captions" src={app.videoCaptions} srcLang="en" label="English" />}
            </video>
            {app.videoDescription && <p id={`${app.id}-video-description`} className="detail-page__media-note">{app.videoDescription}</p>}
          </motion.div>
        </div>
      )}

      {/* Screenshots Carousel */}
      {(!app.videoUrl || app.showScreenshotsWithVideo) && getScreenshotsForApp(app.id) && (
        <div className="container">
          <motion.div
            className="detail-page__screenshots"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h2 className="detail-page__screenshots-title">Screenshots</h2>
            {app.screenshotsDescription && <p className="detail-page__media-note">{app.screenshotsDescription}</p>}
            <div className="carousel-wrapper">
              <ResponsiveContainer
                carouselRef={carouselRef}
                render={(parentWidth) => (
                  <StackedCarousel
                    ref={carouselRef}
                    data={getScreenshotsForApp(app.id)}
                    carouselWidth={parentWidth}
                    slideWidth={app.id === 'optisense' ? Math.min(280, parentWidth - 20) : 280}
                    slideComponent={ScreenshotSlide}
                    maxVisibleSlide={5}
                    currentVisibleSlide={5}
                    useGrabCursor={true}
                    height={500}
                  />
                )}
              />
            </div>
            <div className="carousel-nav">
              <button onClick={() => carouselRef.current?.goBack()} aria-label="Previous screenshot">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M12 15L7 10L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button onClick={() => carouselRef.current?.goNext()} aria-label="Next screenshot">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M8 5L13 10L8 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Board roster carousel — mirrors the BoardRosterCarousel from pantheon-board.com */}
      {app.advisors && app.advisors.length > 0 && (
        <div className="container">
          <motion.div
            className="detail-page__screenshots"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            style={{ touchAction: 'pan-y' }}
          >
            <h2 className="detail-page__screenshots-title">The Board — 22 Historical Advisors</h2>
            <div className="carousel-wrapper">
              <ResponsiveContainer
                carouselRef={advisorCarouselRef}
                render={(parentWidth) => (
                  <StackedCarousel
                    ref={advisorCarouselRef}
                    data={app.advisors}
                    carouselWidth={parentWidth}
                    slideWidth={300}
                    slideComponent={AdvisorSlide}
                    maxVisibleSlide={5}
                    currentVisibleSlide={5}
                    useGrabCursor={true}
                    height={460}
                    fadeDistance={0.55}
                    transitionTime={350}
                  />
                )}
              />
            </div>
            <div className="carousel-nav">
              <button onClick={() => advisorCarouselRef.current?.goBack()} aria-label="Previous advisor">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M12 15L7 10L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button onClick={() => advisorCarouselRef.current?.goNext()} aria-label="Next advisor">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M8 5L13 10L8 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Section Cards */}
      <div className="container">
        <div className="detail-page__sections">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              className="detail-section card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
            >
              {section.title && (
                <h2 className="detail-section__title">{section.title}</h2>
              )}
              <div className="detail-section__content">
                {formatContent(section.content)}
              </div>
            </motion.div>
          ))}
        </div>

        {/* How It Works */}
        {app.howItWorks && (
          <motion.div
            className="detail-page__how-it-works"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h2 className="detail-page__section-heading">How It Works</h2>
            <div className="detail-page__steps">
              {app.howItWorks.map((item) => (
                <div key={item.step} className="detail-page__step">
                  <span className="detail-page__step-number">{item.step}</span>
                  <h3 className="detail-page__step-title">{item.title}</h3>
                  <p className="detail-page__step-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* FAQ */}
        {app.faq && (
          <motion.div
            className="detail-page__faq"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <h2 className="detail-page__section-heading">Frequently Asked Questions</h2>
            {app.faq.map((item, i) => (
              <div key={i} className={`detail-page__faq-item${openFaq === i ? ' detail-page__faq-item--open' : ''}`}>
                <button
                  className="detail-page__faq-question"
                  aria-expanded={openFaq === i}
                  aria-controls={`${app.id}-faq-${i}`}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span>{item.question}</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="detail-page__faq-chevron">
                    <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <div id={`${app.id}-faq-${i}`} aria-hidden={openFaq !== i} className="detail-page__faq-answer">
                  <p>{item.answer}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Bottom CTA */}
        {app.webUrl && app.bottomCtaText && (
          <motion.div
            className="detail-page__bottom-cta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
          >
            <p className="detail-page__cta-text">{app.bottomCtaText}</p>
          </motion.div>
        )}

        {app.appStoreUrl && (
          <motion.div
            className="detail-page__bottom-cta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
          >
            <a
              href={app.appStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="detail-page__download-btn"
            >
              <img
                src="/assets/app-store-badge.svg"
                alt="Download on the App Store"
              />
              <span>Download {app.name}</span>
            </a>
          </motion.div>
        )}

        {app.webUrl && (
          <motion.div
            className="detail-page__bottom-cta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
          >
            <a
              href={app.webUrl}
              target="_blank"
              rel="noreferrer"
              className="detail-page__launch-btn"
              style={app.launchButtonStyle}
            >
              Launch {app.name}
            </a>
          </motion.div>
        )}

        {app.legalLinks && app.legalLinks.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.4 }}
            style={{
              marginTop: 32,
              paddingTop: 20,
              borderTop: '1px solid rgba(255,255,255,0.08)',
              display: 'flex',
              gap: 24,
              flexWrap: 'wrap',
              justifyContent: 'center',
              fontSize: 14,
              opacity: 0.85
            }}
          >
            {app.legalLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--muted, #9ca3af)', textDecoration: 'underline' }}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  )
}
