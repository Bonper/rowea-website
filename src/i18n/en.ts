import type { TranslationCatalog } from './types';

export const en: TranslationCatalog = {
  meta: {
    siteName: 'ROWEA',
    routes: {
      '/': {
        title: 'ROWEA — Global Weather Platform | Weather. Everywhere.',
        description:
          'Weather. Everywhere. A smarter view of our world. Explore ROWEA Weather for real-time conditions, interactive maps, air quality, and proactive alerts across every device.',
      },
      '/features': {
        title: 'Features — ROWEA Global Weather Platform',
        description:
          'Explore all eight ROWEA Weather capabilities: Real-time Weather, Forecasts, Interactive Map, Alerts, Air Quality, Weather Insights, Saved Locations, and Personalization.',
      },
      '/download': {
        title: 'Download & Web Access — ROWEA Weather',
        description:
          'Launch ROWEA Weather in your browser or follow tailored installation guidance for iOS, Android, Windows, macOS, Linux, and Huawei devices.',
      },
      '/installation': {
        title: 'Installation Guide — ROWEA Multi-Platform Setup',
        description:
          'Step-by-step instructions to install and access ROWEA Weather on iPhone, iPad, Android, Windows, macOS, Linux, and Huawei.',
      },
      '/pricing': {
        title: 'Free & Premium — ROWEA Weather Plans',
        description:
          'Compare ROWEA Free and ROWEA Premium: everyday global weather tools free forever, plus 14-day outlook, multi-layer maps, AQI, and custom alerts.',
      },
      '/about': {
        title: 'About ROWEA — Global Weather Platform',
        description:
          'Discover ROWEA’s mission to bring clear, calm, and accessible weather intelligence to users worldwide.',
      },
      '/support': {
        title: 'Support & FAQ — ROWEA Weather',
        description:
          'Answers to frequently asked questions about ROWEA Weather, Free vs. Premium plans, multi-device access, and contacting support.',
      },
      '/privacy': {
        title: 'Privacy Policy — ROWEA',
        description:
          'How the ROWEA website handles display preferences, browser-side device guidance, and standard web hosting traffic.',
      },
      '/terms': {
        title: 'Terms of Service — ROWEA',
        description:
          'Terms governing informational use of the ROWEA introduction website and access to ROWEA Weather.',
      },
      notFound: {
        title: 'Page Not Found — ROWEA',
        description: 'The requested ROWEA page could not be found.',
      },
    },
  },
  common: {
    skipToContent: 'Skip to main content',
    interfacePreviewLabel: 'Interface Preview',
    comingSoon: 'Coming Soon',
    exploreRowea: 'Explore ROWEA',
    openWebApp: 'Open Web App',
    getTheApp: 'Get the App',
    viewInstallGuide: 'Installation Guide',
    changeDevice: 'Change device',
    learnMore: 'Learn more',
    backHome: 'Back to Home',
    languageLabel: 'Language',
    themeLabel: 'Theme',
    lightMode: 'Light',
    darkMode: 'Dark',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    allRightsReserved: 'ROWEA Global Weather Platform.',
  },
  nav: {
    home: 'Home',
    features: 'Features',
    download: 'Download',
    installation: 'Install',
    pricing: 'Pricing',
    about: 'About',
    support: 'Support',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
  },
  footer: {
    tagline: 'Weather. Everywhere. A smarter view of our world.',
    platformHeading: 'Platform',
    companyHeading: 'Resources',
    legalHeading: 'Legal',
    preferencesHeading: 'Preferences',
    contactLabel: 'Support email',
    liveAppLabel: 'Launch ROWEA Weather',
    portalNotice:
      'Official introduction and device guidance portal for ROWEA Weather. Open the live web application anytime at rowea.pages.dev.',
  },
  home: {
    hero: {
      kicker: 'Global Weather Platform',
      headline: 'Weather. Everywhere.',
      subheadline: 'A smarter view of our world.',
      description:
        'ROWEA Weather brings real-time conditions, hourly and multi-day forecasts, interactive atmospheric maps, air quality tracking, and severe weather alerts into one clear, intuitive global experience.',
      primaryCta: 'Explore ROWEA',
      secondaryCta: 'View Core Features',
      imageAlt: 'High-altitude coastal ocean horizon with layered morning clouds representing global atmospheric scale',
      captionBadge: 'Live Web Platform',
    },
    intro: {
      heading: 'Designed for atmospheric clarity across every screen',
      lead: 'Track live weather, review upcoming trends, and monitor places you care about without clutter or guesswork.',
      body: 'Built for everyday commuters, travelers, and global planners, ROWEA Weather unites clear visual forecasts, global location search, insightful temperature and rainfall trends, and timely weather alerts in a calm bilingual interface.',
      principles: [
        {
          title: 'Real-Time & Forward-Looking',
          description:
            'Follow live temperature, feels-like, wind, UV, humidity, and hourly-to-multi-day outlooks at a single glance.',
        },
        {
          title: 'Global Coverage, Local Precision',
          description:
            'Search cities, regions, and airports worldwide, save favorite locations, or check your current spot with one-time location lookup.',
        },
        {
          title: 'Visual Weather Intelligence',
          description:
            'Understand changing skies quickly through 24-hour temperature and rain charts, interactive radar layers, and air quality context.',
        },
      ],
    },
    values: {
      heading: 'Why ROWEA',
      subtitle: 'Built around intuitive design, practical speed, and effortless global access.',
      items: [
        {
          index: '01.',
          title: 'Intuitive experience',
          description:
            'Structured cards, readable numbers, and clear hierarchy make daily conditions and weekly shifts easy to scan in seconds.',
        },
        {
          index: '02.',
          title: 'Modern, focused interface',
          description:
            'Adaptive Light and Dark surfaces keep forecasts legible in bright outdoor sunlight and comfortable at night—free from distracting clutter.',
        },
        {
          index: '03.',
          title: 'Convenient across devices',
          description:
            'Open ROWEA Weather instantly in your browser or add it to your home screen and desktop dock with offline cached support.',
        },
        {
          index: '04.',
          title: 'Bilingual & accessible worldwide',
          description:
            'Switch smoothly between English and Vietnamese, customize °C/°F and wind units, and carry saved favorites wherever you sign in.',
        },
      ],
    },
    ecosystem: {
      heading: 'Core capabilities of ROWEA Weather',
      subtitle:
        'Eight integrated features working together—from essential daily tracking included free to expanded forecasting, mapping, and air quality in ROWEA Premium.',
      imageAlt: 'Orbital perspective of Earth cloud systems and blue atmospheric horizon',
      ctaLabel: 'Explore all 8 features',
    },
    experience: {
      heading: 'A calm, deliberate weather experience',
      subtitle:
        'Every metric—temperature, wind, rainfall probability, UV, and pressure—is organized so you spend seconds checking the sky and more time planning your day.',
      previewNote:
        'Visual showcase: Launch ROWEA Weather directly in your browser at rowea.pages.dev to explore live conditions and forecasts for any city worldwide.',
      imageAlt: 'Smartphone and tablet resting on stone surface displaying a minimal ROWEA Weather interface preview',
      metricsNote: 'Illustrative visual preview of ROWEA Weather across mobile and tablet.',
      highlights: [
        'Glanceable current conditions, hourly timeline, and 24-hour temperature & rain chart',
        'Adaptive Light and Dark surfaces tuned for outdoor legibility',
        'Quick switching between saved global cities and favorite places',
      ],
      ctaLabel: 'Open ROWEA Weather',
    },
    freemium: {
      heading: 'Essential weather free for everyone. Deeper clarity with Premium.',
      subtitle:
        'Start using ROWEA Weather right away at no cost, and unlock extended 14-day forecasts, interactive maps, air quality, and custom alerts when you need more.',
      freeTitle: 'ROWEA Free',
      freeDesc: 'Everyday global weather essentials at no cost—free forever.',
      freePoints: [
        'Real-time weather & current atmospheric metrics',
        'Hourly & multi-day forecasts + 24-hour trend chart',
        'Official severe weather alerts & global city search',
      ],
      premiumTitle: 'ROWEA Premium',
      premiumStatus: '3-day free trial',
      premiumDesc: 'Extended outlook, multi-layer radar maps, air quality details, and custom alert rules.',
      premiumPoints: [
        'Extended outlook up to 14 days & atmospheric insights',
        'Interactive weather map (wind, rain, temp, cloud layers)',
        'Air Quality Index (AQI) breakdown & custom alerts',
      ],
      ctaLabel: 'Compare Free & Premium',
    },
    finalCta: {
      heading: 'Ready to view the world with ROWEA?',
      description:
        'Launch ROWEA Weather straight in your browser or visit our Download & Setup hub to install it cleanly on your phone, tablet, or computer.',
      buttonLabel: 'Explore ROWEA',
      secondaryLabel: 'Device Setup Guide',
    },
  },
  features: {
    kicker: 'Product Capabilities',
    heading: 'Eight core capabilities. One clear view.',
    subtitle:
      'Everything ROWEA Weather offers today—clearly organized by what is included free and what unlocks with ROWEA Premium.',
    availabilityNotice:
      'All eight capabilities below are part of the live ROWEA Weather web platform. Core daily weather tools are included in ROWEA Free, while extended tools carry a ROWEA Premium label.',
    modules: [
      {
        id: 'realtime',
        name: '1. Real-time Weather',
        tier: 'free',
        statusLabel: 'Included in Free',
        summary:
          'Check live temperature, feels-like comfort, daily high/low, humidity, wind, pressure, visibility, UV index, precipitation, cloud cover, and sunrise/sunset times.',
        highlights: [
          'Instant manual refresh whenever conditions shift',
          'Full current metrics from feels-like to UV & pressure',
          'Optional one-time current location lookup',
        ],
      },
      {
        id: 'forecast',
        name: '2. Weather Forecast',
        tier: 'freemium',
        statusLabel: 'Free & Premium',
        summary:
          'Plan ahead with structured hourly outlooks, hourly rainfall details, multi-day forecasts, and extended outlook coverage up to 14 days in ROWEA Premium.',
        highlights: [
          'Hourly conditions & rainfall probability (Free)',
          'Standard multi-day forecast & 24-hour trend view (Free)',
          'Extended forecast horizon up to 14 days (Premium)',
        ],
      },
      {
        id: 'map',
        name: '3. Interactive Weather Map',
        tier: 'premium',
        statusLabel: 'ROWEA Premium',
        summary:
          'Visualize shifting weather systems with an interactive multi-layer map featuring Wind, Precipitation, Temperature, and Cloud Cover layers.',
        highlights: [
          'Live and forecast timeline scrubbing across map layers',
          'Active alert zones highlighted directly on the map',
          'Smooth zoom and recenter map controls',
        ],
      },
      {
        id: 'alerts',
        name: '4. Weather Alerts',
        tier: 'freemium',
        statusLabel: 'Free & Premium',
        summary:
          'Receive official severe weather alerts at no cost, or configure custom per-location threshold rules for storms, heavy rain, strong winds, and temperature extremes.',
        highlights: [
          'Official severe weather advisories always free',
          'Custom threshold alert rules per location (Premium)',
          'Active Alerts & personal Alert Log (Premium)',
        ],
      },
      {
        id: 'air',
        name: '5. Air Quality',
        tier: 'premium',
        statusLabel: 'ROWEA Premium',
        summary:
          'Monitor air health with Air Quality Index (AQI) readings, individual pollutant levels, and deeper atmospheric metrics.',
        highlights: [
          'Clear Air Quality Index (AQI) status overview',
          'PM2.5, PM10, O3, NO2, SO2, and CO breakdown',
          'Extended atmospheric and comfort indicators',
        ],
      },
      {
        id: 'insights',
        name: '6. Weather Insights',
        tier: 'freemium',
        statusLabel: 'Free & Premium',
        summary:
          'Move beyond raw numbers with visual trend charts, smart daily briefings, diurnal temperature swings, and period peak/low/mean metrics.',
        highlights: [
          '24-hour temperature & rain probability chart (Free)',
          'Atmospheric trend analysis & smart briefings (Premium)',
          'Diurnal swing and period peak/low/mean metrics (Premium)',
        ],
      },
      {
        id: 'locations',
        name: '7. Saved Locations',
        tier: 'freemium',
        statusLabel: 'Free & Premium',
        summary:
          'Search cities, regions, and airports across the globe, pin favorite places, browse popular cities, or follow a live multi-location watchlist.',
        highlights: [
          'Global search for cities, regions, and airports (Free)',
          'Favorite saved locations & popular city shortcuts (Free)',
          'Multi-location live weather watchlist (Premium)',
        ],
      },
      {
        id: 'personalization',
        name: '8. Personalized Experience',
        tier: 'freemium',
        statusLabel: 'Free & Premium',
        summary:
          'Tailor units, language, light or dark themes, home-screen installation, and cloud sync—plus custom accent themes and layout density in Premium.',
        highlights: [
          'Custom °C/°F, wind, pressure units & EN/VI switch (Free)',
          'Installable web app, offline cached view & cloud sync (Free)',
          'Accent themes (Navy/Ocean/Slate) & layout density (Premium)',
        ],
      },
    ],
    bottomCtaTitle: 'Experience ROWEA Weather on your device',
    bottomCtaDesc:
      'Open the live web app directly in your browser or check our platform setup guide for quick home-screen access.',
  },
  download: {
    kicker: 'Multi-Device Access',
    heading: 'Use or install ROWEA on your device',
    subtitle:
      'ROWEA Weather runs directly in your browser today and installs cleanly as a home-screen or desktop app—with no automatic downloads or forced redirects.',
    detectedPrefix: 'Suggested device',
    manualOverrideLabel: 'Not your device? Pick your platform manually below or click Change device.',
    accuracyDisclaimer:
      'Automatic device suggestions are best-effort and not 100% exact across every browser configuration. Feel free to select your exact operating system manually below.',
    confidenceLabel: 'Match confidence',
    confidenceLevels: {
      high: 'High',
      medium: 'Medium',
      low: 'Low / Ambiguous',
    },
    platformNames: {
      android: 'Android',
      ios: 'iOS / iPadOS',
      windows: 'Windows',
      macos: 'macOS',
      linux: 'Linux',
      huawei: 'Huawei Device',
      unknown: 'General Web Device',
    },
    noAutoActionNotice:
      'Nothing downloads automatically—you stay in full control of what you open or install.',
    apkCard: {
      title: 'Android APK Package',
      statusPending: 'Coming Soon — Direct Web App Recommended Today',
      statusReady: 'Verified Android APK Available',
      versionLabel: 'Version',
      sizeLabel: 'File Size',
      sha256Label: 'SHA-256 Checksum',
      notPublishedValue: 'In preparation (Coming Soon)',
      buttonComingSoon: 'Android APK — Coming Soon',
      buttonDownload: 'Download Android APK',
      honestyNote:
        'A standalone signed Android APK is not published yet. In the meantime, you can use ROWEA Weather immediately in your Android browser or add it to your home screen for an app-like experience.',
    },
    pwaCard: {
      title: 'Instant Web & Home-Screen App',
      statusLabel: 'Available Now on rowea.pages.dev',
      description:
        'Use ROWEA Weather right away in any modern browser, or add it directly to your phone’s home screen or desktop dock—no app store download required.',
      openWebAppCta: 'Open ROWEA Weather',
      openGuideCta: 'Open Step-by-Step Guide',
    },
    huaweiNotice: {
      title: 'Huawei & HarmonyOS Guidance',
      emuiLegacy:
        'For Android-compatible EMUI or earlier HarmonyOS devices, opening or installing ROWEA Weather from your browser works immediately today; optional APK support will be evaluated when an Android package is released.',
      harmonyNext:
        'On HarmonyOS NEXT, do not assume Android APK compatibility—opening and adding ROWEA Weather through your browser is the recommended path.',
      undetermined:
        'Huawei devices span distinct software generations (Android-based EMUI, earlier HarmonyOS, and HarmonyOS NEXT). Installing or opening ROWEA Weather directly via your browser ensures smooth compatibility across models.',
    },
    manualSelectorTitle: 'Select your platform manually',
    manualSelectorSubtitle:
      'Choose any operating system below to see tailored access and installation steps.',
    platforms: {
      android: {
        id: 'android',
        name: 'Android',
        deliveryLabel: 'Available Now: Browser & Home-Screen App · APK Coming Soon',
        badgeText: 'Instant Web App + Upcoming APK',
        headline: 'ROWEA for Android',
        summary:
          'Open ROWEA Weather immediately in Chrome or your Android browser, and pin it to your home screen for quick full-screen access. A dedicated Android APK package is coming soon.',
        compatibilityNote:
          'Adding ROWEA Weather from Chrome creates a fast home-screen icon with cached offline viewing while the standalone APK is prepared.',
        stepsTitle: 'Quick setup on Android',
        steps: [
          'Open ROWEA Weather (rowea.pages.dev) in Google Chrome or another modern Android browser.',
          'Tap the browser menu (⋮) and choose "Add to Home screen" or "Install app".',
          'Confirm to launch ROWEA directly from your Android home screen.',
        ],
      },
      ios: {
        id: 'ios',
        name: 'iOS / iPadOS',
        deliveryLabel: 'Recommended: Safari Add to Home Screen',
        badgeText: 'iPhone & iPad Web App',
        headline: 'ROWEA for iPhone & iPad',
        summary:
          'Enjoy ROWEA Weather on iPhone and iPad directly in Safari, or add it to your Home Screen for an uncluttered, full-screen app experience.',
        compatibilityNote:
          'If your iPad was detected similarly to a desktop computer, selecting iOS / iPadOS gives you the dedicated Safari touch-screen setup steps.',
        stepsTitle: 'Safari installation on iPhone & iPad',
        steps: [
          'Open ROWEA Weather (rowea.pages.dev) in Safari on your iPhone or iPad.',
          'Tap the Share button in the Safari toolbar.',
          'Select "Add to Home Screen" and tap Add to place ROWEA alongside your apps.',
        ],
      },
      windows: {
        id: 'windows',
        name: 'Windows',
        deliveryLabel: 'Recommended: Desktop Web App (Edge / Chrome)',
        badgeText: 'Windows Desktop App',
        headline: 'ROWEA for Windows',
        summary:
          'Run ROWEA Weather as a standalone desktop window on Windows 10 or Windows 11 through Microsoft Edge or Google Chrome.',
        compatibilityNote:
          'Installing from your browser creates a clean taskbar shortcut and standalone window without a heavy installer.',
        stepsTitle: 'Quick setup on Windows',
        steps: [
          'Open ROWEA Weather (rowea.pages.dev) in Microsoft Edge or Google Chrome.',
          'Click the Install icon on the right side of the address bar (or open Browser Menu → Apps).',
          'Confirm installation to pin ROWEA to your Windows taskbar or Start menu.',
        ],
      },
      macos: {
        id: 'macos',
        name: 'macOS',
        deliveryLabel: 'Recommended: Mac Web App (Safari / Chrome / Edge)',
        badgeText: 'macOS Dock App',
        headline: 'ROWEA for Mac',
        summary:
          'Launch ROWEA Weather on your Mac in Safari (Add to Dock on macOS Sonoma and newer), Google Chrome, or Microsoft Edge.',
        compatibilityNote:
          'Running ROWEA as a Dock app gives you one-click weather access without cluttering browser tabs.',
        stepsTitle: 'Quick setup on macOS',
        steps: [
          'Open ROWEA Weather (rowea.pages.dev) in Safari, Chrome, or Edge.',
          'In Safari, choose File → Add to Dock; in Chrome or Edge, click the Install icon in the address bar.',
          'Open ROWEA anytime straight from your Mac Dock or Applications folder.',
        ],
      },
      linux: {
        id: 'linux',
        name: 'Linux',
        deliveryLabel: 'Recommended: Desktop Browser App',
        badgeText: 'Linux Desktop Web App',
        headline: 'ROWEA for Linux',
        summary:
          'Use ROWEA Weather in any modern Linux browser or create a standalone desktop launcher using Chrome, Chromium, Brave, or Edge.',
        compatibilityNote:
          'Works smoothly across desktop Linux distributions with zero extra dependencies.',
        stepsTitle: 'Quick setup on Linux',
        steps: [
          'Open ROWEA Weather (rowea.pages.dev) in Chrome, Chromium, Brave, or Microsoft Edge.',
          'Click the install prompt in the address bar or open Browser Menu → Apps → Install ROWEA.',
          'Pin the shortcut to your application launcher or dock.',
        ],
      },
      huawei: {
        id: 'huawei',
        name: 'Huawei',
        deliveryLabel: 'Recommended: Browser & Home-Screen App',
        badgeText: 'Huawei Web App Priority',
        headline: 'ROWEA for Huawei Devices',
        summary:
          'Access ROWEA Weather immediately through Huawei Browser or another modern mobile browser and save it to your home screen for quick daily checks.',
        compatibilityNote:
          'Huawei models run different system environments—from Android-based EMUI and earlier HarmonyOS to HarmonyOS NEXT—so browser installation is the safest universal option.',
        stepsTitle: 'Quick setup on Huawei',
        steps: [
          'Open ROWEA Weather (rowea.pages.dev) in Huawei Browser or a modern mobile browser.',
          'Open the browser menu and select "Add to Home Screen" or "Add shortcut".',
          'Launch ROWEA directly from your home screen without needing third-party app stores.',
        ],
      },
    },
  },
  installation: {
    kicker: 'Setup Guides',
    heading: 'Platform installation guide',
    subtitle:
      'Simple, device-specific steps to open ROWEA Weather and save it as a fast app shortcut on mobile and desktop.',
    imageAlt: 'Minimalist workspace with laptop and smartphone prepared for multi-device access',
    selectPlatformLabel: 'Choose platform guide',
    safetyNote:
      'Safety reminder: Only access ROWEA Weather through official ROWEA channels (rowea.pages.dev) and avoid unofficial third-party installers.',
    openWebApp: 'Open ROWEA Weather',
    openDownloadPage: 'Back to Download Hub',
  },
  pricing: {
    kicker: 'Plans & Access',
    heading: 'Free essentials. Premium depth when you want more.',
    subtitle:
      'Start using ROWEA Weather free forever, or explore ROWEA Premium for extended 14-day outlooks, multi-layer maps, air quality, and custom alerts.',
    notice:
      'Plan overview: ROWEA Free is ready to use immediately inside ROWEA Weather. When eligible, accounts can start a 3-day free trial of ROWEA Premium directly inside the app; online payment checkout rolls out inside the app itself.',
    freeTier: {
      name: 'ROWEA Free',
      subtitle: 'Everyday global weather clarity',
      priceLabel: 'Free forever',
      badge: 'Included',
      description:
        'Everything needed to track current weather, check daily and hourly changes, search places worldwide, and stay informed on severe weather alerts.',
      features: [
        'Real-time weather & complete current atmospheric metrics',
        'Hourly conditions, hourly rainfall & multi-day forecast',
        '24-hour temperature & rain probability trend chart',
        'Official severe weather alerts (always free)',
        'Global city, region & airport search + favorite locations',
        '°C/°F & wind/pressure units, EN/VI, Light/Dark themes & cloud sync',
      ],
      ctaLabel: 'Start with ROWEA Free',
    },
    premiumTier: {
      name: 'ROWEA Premium',
      subtitle: 'Extended forecasts, maps & air quality',
      priceLabel: '$2.99 / month · $19.99 / year',
      vietnamPriceLabel: 'Vietnam reference: 49,000 VND / month · 399,000 VND / year',
      badge: '3-day free trial',
      description:
        'Designed for weather enthusiasts, frequent travelers, and planners who want longer forecast horizons, visual radar maps, air quality details, and tailored alerts.',
      features: [
        'Extended weather outlook up to 14 days',
        'Interactive Weather Map (Wind, Precipitation, Temp & Cloud layers)',
        'Air Quality Index (AQI) & pollutant breakdown (PM2.5, PM10, O3, NO2, SO2, CO)',
        'Weather Insights: trend analytics, diurnal swing & smart daily briefings',
        'Custom per-location alert threshold rules + Active Alerts & Alert Log',
        'Multi-location live watchlist, custom accent themes & layout density',
      ],
      statusNote:
        'Eligible accounts can activate a 3-day free trial inside ROWEA Weather. Online payment checkout is managed within the application as billing becomes available.',
      ctaLabel: 'Explore inside ROWEA Weather',
    },
  },
  about: {
    kicker: 'About ROWEA',
    heading: 'A smarter, calmer view of our world.',
    subtitle:
      'ROWEA exists to turn complex global weather information into a clear, fast, and dependable daily experience across every screen.',
    visionTitle: 'Why we built ROWEA',
    visionBody: [
      'Weather shapes everyday choices—from morning commutes and weekend plans to flights and outdoor safety—yet many weather apps overwhelm people with visual noise, intrusive ads, and inconsistent interfaces across devices.',
      'ROWEA Weather brings clarity first: pairing disciplined typography and structured meteorological views with real-time metrics, multi-day forecasts, interactive atmospheric maps, and air quality context.',
      'Whether you check one hometown or monitor destinations around the globe, ROWEA keeps essential daily tools free while offering deeper analytical layers through ROWEA Premium.',
    ],
    pillars: [
      {
        title: 'Clarity Over Clutter',
        description:
          'Every screen highlights what matters right now—temperature, wind, rain chance, and alerts—with clean Light and Dark legibility.',
      },
      {
        title: 'Built for Every Screen',
        description:
          'From phones and tablets to desktop workstations, ROWEA works immediately in your browser and installs neatly without platform lock-in.',
      },
      {
        title: 'Bilingual & Global',
        description:
          'Full English and Vietnamese support, flexible measurement units, and global search make ROWEA welcoming anywhere.',
      },
    ],
    roadmapNoteTitle: 'Experience ROWEA Weather Today',
    roadmapNoteBody:
      'Explore live forecasts, save favorite cities, and customize your display directly in the ROWEA Weather web platform at rowea.pages.dev.',
  },
  support: {
    kicker: 'Help & Answers',
    heading: 'Support & frequently asked questions',
    subtitle:
      'Find quick answers about using ROWEA Weather, Free vs. Premium features, mobile access, and how to reach our support team.',
    categories: {
      all: 'All Topics',
      product: 'Using ROWEA',
      plans: 'Free & Premium',
      platforms: 'Devices & Setup',
      privacy: 'Privacy',
    },
    faqHeading: 'Frequently asked questions',
    faqs: [
      {
        id: 'what-is-rowea',
        category: 'product',
        question: 'What is ROWEA?',
        answer:
          'ROWEA is a global weather platform designed to make tracking current conditions, hourly and multi-day forecasts, interactive weather maps, air quality, and weather alerts intuitive across mobile and desktop devices.',
      },
      {
        id: 'is-rowea-free',
        category: 'plans',
        question: 'Is ROWEA free to use?',
        answer:
          'Yes. ROWEA Free is free forever and includes real-time weather metrics, hourly and multi-day forecasts, 24-hour trend charts, official severe weather alerts, global city search, favorite locations, Light/Dark themes, English & Vietnamese support, and cloud sync when signed in.',
      },
      {
        id: 'what-is-premium',
        category: 'plans',
        question: 'What is included in ROWEA Premium?',
        answer:
          'ROWEA Premium unlocks extended outlooks up to 14 days, the interactive multi-layer weather map (Wind, Precipitation, Temperature, Cloud Cover), Air Quality Index (AQI) and pollutant breakdowns, deeper Weather Insights briefings, custom per-location alert rules, a multi-location live watchlist, and custom accent themes and layout density. Reference rates inside the app are $2.99/month ($19.99/year) or 49,000 VND/month (399,000 VND/year), with a 3-day free trial for eligible accounts.',
      },
      {
        id: 'check-other-location',
        category: 'product',
        question: 'How can I check weather in another location?',
        answer:
          'Inside ROWEA Weather (rowea.pages.dev), use the global search bar to look up cities, regions, or airports worldwide, pick from popular cities, or save places to your Favorites for quick switching anytime.',
      },
      {
        id: 'mobile-support',
        category: 'platforms',
        question: 'Does ROWEA support mobile devices?',
        answer:
          'Yes. ROWEA Weather works smoothly on iPhone, iPad, Android, and Huawei browsers, and can be added directly to your mobile home screen as a fast app shortcut with offline cached viewing. A standalone Android APK package is also planned as Coming Soon.',
      },
      {
        id: 'contact-support',
        category: 'product',
        question: 'How can I contact support?',
        answer:
          'You can reach the ROWEA support team anytime by emailing rowea.support@gmail.com. We are happy to help with product questions, feedback, or platform setup guidance.',
      },
      {
        id: 'device-detection-limits',
        category: 'platforms',
        question: 'What if the Download page suggests the wrong device?',
        answer:
          'Browser privacy settings or tablet desktop-mode settings can occasionally cause a browser to suggest another operating system. Simply click "Change device" or select your exact platform manually on the Download or Install page.',
      },
      {
        id: 'website-preferences',
        category: 'privacy',
        question: 'What does this introduction website remember in my browser?',
        answer:
          'This introduction website stores only your chosen interface language (English or Vietnamese) and color theme (Light or Dark) in browser preference storage so your display stays consistent between visits.',
      },
    ],
    guidanceTitle: 'Still need help?',
    guidanceDescription:
      'Reach out directly by email or browse our device setup and privacy resources below.',
    contactCardTitle: 'Email ROWEA Support',
    contactCardDetail: 'Questions, feedback, or setup assistance—write to us directly at rowea.support@gmail.com.',
    contactCardAction: 'Email rowea.support@gmail.com',
    guidanceSteps: [
      {
        title: 'Choose Your Device Setup',
        detail: 'Check tailored recommendations or switch platforms manually on the Download page.',
        actionLabel: 'Open Download Hub',
        to: '/download',
      },
      {
        title: 'Step-by-Step Installation',
        detail: 'Follow browser and home-screen setup instructions for iOS, Android, Desktop, and Huawei.',
        actionLabel: 'Open Installation Guide',
        to: '/installation',
      },
      {
        title: 'Review Website Privacy',
        detail: 'Read how this showcase site handles display preferences and standard hosting traffic.',
        actionLabel: 'Read Privacy Policy',
        to: '/privacy',
      },
    ],
  },
  privacy: {
    kicker: 'Legal & Transparency',
    heading: 'Privacy Policy',
    lastUpdated: 'Applies to the ROWEA Introduction Website',
    intro:
      'This Privacy Policy explains how this ROWEA introduction website operates. It applies to this informational showcase and device-guidance site; when you launch the ROWEA Weather application itself, in-app account and location settings are managed directly within the app.',
    sections: [
      {
        title: '1. Informational Website Scope',
        paragraphs: [
          'This website introduces ROWEA Weather, explains Free and Premium features, and provides installation guidance across mobile and desktop platforms.',
          'Suggested platform detection on the Download page runs locally inside your browser solely to display matching installation steps on your screen and does not send personal profiles from this website.',
        ],
      },
      {
        title: '2. Browser Preference Storage',
        paragraphs: [
          'To remember your viewing preferences across visits, this website saves only two non-identifying settings in your browser preference storage: your chosen display language ("en" or "vi") and theme ("light" or "dark").',
          'You can clear or disable browser storage anytime in your browser settings, which simply returns language and theme preferences to automatic defaults.',
        ],
      },
      {
        title: '3. Standard Web Hosting Traffic',
        paragraphs: [
          'Like any modern website, standard web hosting and content delivery infrastructure automatically processes routine connection metadata (such as IP address, requested page path, timestamp, and browser header details) to deliver pages securely and reliably.',
        ],
      },
      {
        title: '4. Contact & Policy Updates',
        paragraphs: [
          'If you have questions about this Privacy Policy or how ROWEA handles website preferences, please contact rowea.support@gmail.com. This notice may be updated as ROWEA expands across additional platforms.',
        ],
      },
    ],
  },
  terms: {
    kicker: 'Legal & Usage',
    heading: 'Terms of Service',
    lastUpdated: 'Applies to the ROWEA Introduction Website',
    intro:
      'By accessing this ROWEA introduction website, you agree to the informational terms described below.',
    sections: [
      {
        title: '1. Informational Purpose',
        paragraphs: [
          'This website introduces the ROWEA brand, outlines the features of ROWEA Free and ROWEA Premium available in ROWEA Weather, and provides multi-platform setup instructions.',
          'Any items labeled "Coming Soon" (such as upcoming standalone Android APK packaging) reflect planned delivery options not yet published for download.',
        ],
      },
      {
        title: '2. Software Access & Safety',
        paragraphs: [
          'Always access ROWEA Weather through official ROWEA links (rowea.pages.dev) and never install unofficial third-party packages claiming to represent ROWEA.',
        ],
      },
      {
        title: '3. Device Guidance',
        paragraphs: [
          'Automated platform suggestions on the Download page are offered as a convenience and may vary depending on browser settings. You remain responsible for confirming your device platform before installing any shortcut or software.',
        ],
      },
      {
        title: '4. Intellectual Property & Contact',
        paragraphs: [
          'The ROWEA name, logo, slogan ("Weather. Everywhere."), and original visual assets on this site belong to ROWEA. This website is provided on an "as is" and "as available" basis. For questions, contact rowea.support@gmail.com.',
        ],
      },
    ],
  },
  notFound: {
    heading: 'Page not found',
    description: 'The link you followed may be outdated or the page does not exist on the ROWEA website.',
    ctaLabel: 'Return to ROWEA Home',
  },
};
