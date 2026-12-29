import Section from '../common/Section'
import AppCard from './AppCard'

export const apps = [
  {
    id: 'weathernavigator',
    name: 'WeatherNavigator',
    tagline: 'AI weather-safe navigation. Skye sees the storm before you do.',
    description: 'The only navigation app that shows you the weather along your entire route — at the time you\'ll actually be there. Colour-coded routes, predictive storm intercept, and an AI co-pilot named Skye that briefs you before every drive and reroutes you around hazards in real time.',
    fullDescription: `WeatherNavigator is the only navigation app that shows you the weather along your entire route — at the time you'll actually be there.

Google Maps shows traffic. WeatherNavigator shows weather. See exactly what conditions you'll drive through, colour-coded on your route: green for clear, blue for mild, orange for moderate, red for severe.

WEATHER-AWARE NAVIGATION
• Colour-coded route shows weather severity at every point along your drive
• 6 live weather map layers: precipitation, snow, temperature, wind, clouds, pressure
• Live traffic layer with route-specific speed colouring
• Weather-safe alternative routes when hazards are detected
• Automatic rerouting around severe weather with AI explanation
• Multi-stop trip planning with weather at every waypoint
• Weather annotations along your route when zoomed out

SKYE — YOUR AI WEATHER CO-PILOT
• "Take me to Sydney via Coffs Harbour" — fully hands-free voice navigation
• AI weather briefing before every drive: "Clear skies for the first hour, heavy rain near Coffs Harbour in about 3 hours"
• Ask questions while driving: "How long will this rain last?"
• Proactive hazard warnings: Skye explains what's ahead and recommends actions
• Adapts to your driving style — learns your alert preferences over time
• Turn-by-turn voice directions with full road name expansion

DESIGNED FOR DRIVERS
• CarPlay support — full navigation on your car display
• 2D and 3D navigation views with smooth animated arrowhead
• "Hey Skye" wake word for hands-free activation
• Choose your preferred Apple voice for Skye
• Works offline for navigation (weather requires connectivity)

BUILT ON REAL DATA
• Weather forecasts from Apple WeatherKit and Open-Meteo
• Live precipitation radar: NWS NEXRAD (USA) and OpenWeatherMap (global)
• Bureau of Meteorology AWS observation cross-check (Australia)
• Routing powered by Google Maps
• AI powered by Claude (Anthropic) for natural conversation
• Time-aligned forecasts: see what the weather will be when YOU arrive at each point, not what it is now

WHY WEATHERNAVIGATOR?
Every other navigation app shows you a blue line on a map. WeatherNavigator shows you the weather along that line — at the exact time you'll be driving through it. No more checking the weather app separately. No more driving blind into a storm.

Whether it's a 20-minute commute or a 10-hour road trip, WeatherNavigator keeps you informed and safe.

SUBSCRIPTION
WeatherNavigator offers a 7-day free trial with full access to all features. After the trial:
• Monthly: $3.99/month
• Annual: $29.99/year (save 37%)

Payment is charged to your Apple ID account. Subscriptions automatically renew unless cancelled at least 24 hours before the end of the current period. Manage subscriptions in Settings > Apple ID > Subscriptions.`,
    icon: '/assets/weathernavigator-icon.png',
    appStoreUrl: 'https://apps.apple.com/au/app/weathernavigator/id6761960363',
    marketingUrl: '/weathernavigator/marketing.html',
    trustSignals: ['Apple WeatherKit', 'CarPlay', 'Skye AI Co-pilot', '7-day free trial'],
    howItWorks: [
      { step: 1, title: 'Plan your drive', description: 'Tell Skye where you\'re going. She briefs you on weather along the entire route — at the time you\'ll actually be there, not now.' },
      { step: 2, title: 'See the weather, not just the road', description: 'Your route is colour-coded for hazards — green clear, orange moderate, red severe. Tap any segment for the forecast at that point.' },
      { step: 3, title: 'Drive with a co-pilot', description: 'Skye warns you minutes before rain reaches you, reroutes around storms, and answers questions hands-free. CarPlay supported.' }
    ],
    faq: [
      { question: 'Where does the weather data come from?', answer: 'Forecasts are from Apple WeatherKit (primary) and Open-Meteo (fallback). Live radar uses NWS NEXRAD in the US and OpenWeatherMap globally. Australian users also get a Bureau of Meteorology AWS observation cross-check on the precipitation layer.' },
      { question: 'Does it work in my country?', answer: 'Forecasts and routing are available globally. Some live-radar layers are region-specific (NEXRAD is US, OpenWeatherMap is global, BoM is Australia).' },
      { question: 'Do I need a subscription?', answer: 'There\'s a 7-day free trial of every feature. After that, Monthly is $3.99/month and Annual is $29.99/year (which works out to $2.50/month). Both unlock the same complete feature set.' },
      { question: 'Does it support CarPlay?', answer: 'Yes — full navigation, alerts, and Skye briefings work on CarPlay displays.' },
      { question: 'Is it available on Android?', answer: 'Not yet. WeatherNavigator is currently iOS-only with CarPlay support. Android is on the roadmap.' }
    ],
    legalLinks: [
      { label: 'Privacy Policy', href: '/weathernavigator/privacy-policy.html' },
      { label: 'Terms of Use (EULA)', href: '/weathernavigator/terms-of-use.html' }
    ]
  },
  {
    id: 'optisense',
    name: 'OptiSense',
    tagline: 'Your Personal Metabolic Intelligence.',
    description: "OptiSense brings together physiological insights, glucose patterns, nutrition and exercise, helping you explore the connections between your body's responses and everyday choices. Discover. Act. Enhance.",
    fullDescription: `Your body tells a story every day. Understanding that story requires more than looking at individual health metrics.

OptiSense goes beyond conventional health data tracking, bringing together physiological and metabolic information to help you explore what is happening in your body and what may be influencing it.

PHYSIOLOGICAL INTELLIGENCE
Explore the patterns in your body's available health and activity information.
• Review sleep, heart rate and heart rate variability (HRV).
• Explore daily activity and workout patterns.
• See contributing metrics and changes over time using available Apple Health information.

METABOLIC INTELLIGENCE
Explore your glucose patterns in the context of meals, nutrition and physical activity.
• Review available glucose readings and trends alongside recorded meals and workouts.
• Explore meal and nutrition information, including carbohydrate estimates.
• Compare recorded meal responses where sufficient data is available, including when workouts took place.

CONNECTING THE DOTS
The value lies in viewing information together. OptiSense helps you explore how recorded food choices and physical activity relate to your observed glucose patterns, while keeping physiological information in view. These observations can provide context for everyday decisions, but do not establish cause and effect.

NUTRITION AND AI INSIGHTS
Use meal logging and AI-assisted food analysis to estimate nutritional information and add context to your daily patterns. Explore estimated glycaemic index (GI) and glycaemic load (GL) where available. Estimates are not measurements and may be incomplete or inaccurate. AI-assisted insights are designed for general wellbeing education, not medical advice.

YOUR WELLBEING JOURNEY
Discover. Act. Enhance.

IMPORTANT INFORMATION
OptiSense is designed for general wellbeing and informational purposes. It is not a diagnostic or treatment tool and is not a substitute for medical advice. Do not use its insights to make medication or treatment decisions. Data and features depend on the available sources, permissions, records and app version. Glucose readings must come from a compatible data source; OptiSense does not measure glucose itself.`,
    icon: '/assets/optisense-icon.png',
    appStoreUrl: 'https://apps.apple.com/au/app/optisense/id6757113295',
    videoUrl: '/assets/optisense-demo.mp4',
    videoPoster: '/assets/optisense-demo-poster.jpg',
    videoTitle: 'Explore OptiSense in action',
    videoDescription: 'Illustrative examples show estimated meal nutrients, glucose patterns and recorded walks on separate mornings. The meals and activity timing differ; the comparison does not establish the effect of either on glucose.',
    portraitVideo: true,
    showScreenshotsWithVideo: true,
    screenshotsDescription: 'App Store gallery captures from versions 3.2.2–3.2.4, displaying example data. Actual screens and available readings may vary.',
    howItWorks: [
      { step: 1, title: 'Discover', description: 'Explore patterns in the available physiological, glucose, nutrition and activity information.' },
      { step: 2, title: 'Act', description: 'Use those observations as context for informed everyday choices.' },
      { step: 3, title: 'Enhance', description: 'Review your patterns over time and build a better understanding of your wellbeing.' }
    ],
    faq: [
      { question: 'What is Physiological Intelligence?', answer: 'A way to explore available patterns in your physiological and activity information, such as sleep, heart rate and HRV.' },
      { question: 'What is Metabolic Intelligence?', answer: 'A way to explore available glucose information alongside recorded meals, nutrition and physical activity. Observed relationships do not prove causation.' },
      { question: 'Does OptiSense measure glucose?', answer: 'No. Glucose information depends on compatible data shared with Apple Health and the available readings. OptiSense itself does not measure glucose.' },
      { question: 'Can I use OptiSense without glucose readings?', answer: 'Yes. You can explore physiological information and track nutrition and activity using available records. Glucose-specific views require compatible readings or labelled sample data.' },
      { question: 'Are nutrition and glycaemic estimates exact?', answer: 'No. They are estimates based on the information available, including portions and ingredients. They do not predict your individual glucose response.' },
      { question: 'Is OptiSense a medical tool?', answer: 'OptiSense is for general wellbeing and informational use. It does not diagnose or treat conditions and is not a substitute for qualified medical advice.' }
    ]
  },
  {
    id: 'forava',
    name: 'Forava',
    tagline: 'AI-powered cultural digital gifting.',
    description: 'Create personalised digital gifts across 12+ cultural celebrations including Diwali, Chinese New Year, Christmas, and more. Features Gratitude links to your favourite gift cards.',
    fullDescription: `Transform Cultural Celebrations with AI-Powered Digital Gifts

Forava brings the world's most beautiful cultural traditions to your fingertips through AI-generated personalised digital gifts.

12+ CULTURAL TRADITIONS SUPPORTED:
• Hindu: Diwali, Raksha Bandhan, Holi
• Chinese: Chinese New Year, Mid-Autumn Festival
• Christian: Christmas, Easter
• Islamic: Eid al-Fitr, Eid al-Adha
• Buddhist: Vesak Day
• Jewish: Hanukkah, Rosh Hashanah
• Universal: Anniversaries

AI-POWERED AUTHENTICITY:
• Advanced AI creates culturally accurate artwork
• Traditional, modern, elegant, spiritual themes
• Culturally appropriate colours, symbols, elements
• Personal messages in multiple languages

FLEXIBLE PRICING:
• Free Tier: 3 generations (watermarked)
• Credit Packs: $9.99-$59.99
• Regeneration and unlock new image: $0.99

Perfect for families maintaining traditions!`,
    icon: '/assets/forava-icon.png',
    appStoreUrl: 'https://apps.apple.com/au/app/forava/id6755642976'
  },
  {
    id: 'kidz',
    name: 'Kidz Magical Story Teller',
    tagline: 'Bridges cultures, preserves languages, & nurtures the timeless art of creative storytelling.',
    description: 'Transform voice recordings into illustrated stories with AI. Supports 40+ languages and multiple animation styles including Disney/Pixar, Anime, and Bollywood aesthetics. Privacy-focused with no ads and no data collection.',
    fullDescription: `Transform your child's imagination into magical visual stories with AI!

Kidz Magical Story Teller empowers children to become storytellers by simply speaking. Our advanced AI transforms voice recordings into beautiful, illustrated stories in over 40 languages, making storytelling accessible to families worldwide.

MAGICAL FEATURES:
• Voice-to-Story Magic: Record your voice, watch AI create illustrated stories
• 40+ Languages: From English to Mandarin, Arabic to Vietnamese - preserve your heritage
• Cultural Animation Styles: Disney/Pixar, Anime, Bollywood, French & more
• Professional Narration: High-quality AI voices bring stories to life
• Offline Library: Save and replay stories anytime, anywhere
• Family Sharing: Create stories together across generations

GLOBAL IMPACT:
Perfect for multilingual families, language learners, and cultural preservation. Help children maintain connections to their heritage while developing creativity in a digital world.

BENEFITS:
• Develops creative thinking and storytelling skills
• Enhances language learning and pronunciation
• Builds confidence in self-expression
• Preserves family stories and cultural heritage
• Encourages imaginative play without screens

PERFECT FOR:
• Bedtime stories in your native language
• Language learning practice for children
• Preserving grandparents' stories
• Creative play and imagination development
• Cultural education and heritage preservation

PREMIUM EXPERIENCE:
Start with 5 free stories, then unlock unlimited creativity. No ads, no data collection - just pure storytelling magic.

"In our increasingly connected yet digitally distant world, Magical Story Teller bridges cultures, preserves languages, and nurtures the timeless art of storytelling."`,
    icon: '/assets/kidz-icon.png',
    appStoreUrl: 'https://apps.apple.com/au/app/kidz-magical-story-teller/id6749134857'
  }
]

export default function Apps() {
  return (
    <Section id="apps">
      <div className="section__head">
        <h2>Lifestyle</h2>
        <p className="muted">Improve your, and your loved ones, mental and physical wellbeing.</p>
      </div>

      <div className="apps">
        {apps.map((app, index) => (
          <AppCard key={index} app={app} />
        ))}
      </div>
    </Section>
  )
}
