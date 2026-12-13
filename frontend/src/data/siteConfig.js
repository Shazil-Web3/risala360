// Central site configuration and statutory compliance data for Risala Global LLC / RISALA360: Fitness Hub
export const siteConfig = {
  app: {
    name: 'RISALA360: Fitness Hub',
    shortName: 'RISALA360',
    tagline: 'Your All-in-One AI Kitchen, Budget Meal Planner, Workout & Hydration Companion',
    statusBadge: 'Google Play Android App',
    effectiveDate: 'December 13, 2026',
  },
  company: {
    name: 'Risala Global LLC',
    legalName: 'Risala Global LLC',
    shortName: 'Risala Global',
    tagline: 'AI Kitchen, Budget Meal Planner, Workout & Hydration Mobile App',
    description:
      'Risala Global LLC is the developer and operator of RISALA360: Fitness Hub, a multi-language AI kitchen, meal planning, calorie estimation, workout, and hydration companion mobile application.',
    domain: 'risala360.com',
    url: 'https://risala360.com',
    email: {
      general: 'support@risala360.com',
      support: 'support@risala360.com',
      privacy: 'support@risala360.com',
    },
    phone: '+971 52 244 5792',
    phoneRaw: '971522445792',
    licenseNumber: '2430072.01',
    dunsNumber: '571205745',
    copyrightYear: '2024',
    address: {
      line1: 'Sharjah Media City (SHAMS)',
      locality: 'Sharjah',
      city: 'Sharjah',
      country: 'United Arab Emirates',
      full: 'Sharjah Media City (SHAMS), Sharjah, United Arab Emirates',
    },
    workingHours: 'Monday - Saturday: 09:00 - 18:00 GST',
  },
  navLinks: [
    { name: 'Home', href: '/' },
    { name: 'Features', href: '/services' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Account Deletion', href: '/account-deletion' },
    { name: 'About', href: '/about' },
    { name: 'Support', href: '/contact' },
  ],
  appFeatures: [
    {
      id: 'multi-language-recipes',
      title: 'Multi-Language AI Recipes',
      icon: 'Languages',
      description:
        'Step-by-step dishes in English, Urdu, Arabic, Hindi, and Spanish with Right-to-Left support.',
      details: [
        'Full recipe instructions in English, Urdu, Arabic, Hindi, and Spanish',
        'Native Right-to-Left (RTL) layout support for Arabic and Urdu',
        'Structured preparation steps and ingredient measurements',
      ],
    },
    {
      id: 'portion-calorie-calculator',
      title: 'Dynamic Portion & Calorie Calculator',
      icon: 'Calculator',
      description:
        'Adjust servings from 1 to 20+ and see exact calories and macros update live.',
      details: [
        'Instant serving scaling from 1 portion up to 20+ servings',
        'Live protein, carbohydrate, fat, and calorie recalculation',
        'Automatic ingredient quantity adjustments for family or solo cooking',
      ],
    },
    {
      id: 'ingredient-finder',
      title: 'My Kitchen Ingredient Finder',
      icon: 'UtensilsCrossed',
      description:
        'Enter ingredients you already have at home to discover local dishes.',
      details: [
        'Pantry-first recipe suggestions based on ingredients you have on hand',
        'Reduces food waste with practical local meal ideas',
        'Filter suggestions by dietary preference and preparation time',
      ],
    },
    {
      id: 'ai-photo-check',
      title: 'AI Photo Check',
      icon: 'Camera',
      description:
        'Snap or upload a photo of fridge items for recipe ideas, or a meal to estimate calories.',
      details: [
        'Scan fridge ingredients to generate meal suggestions',
        'Upload meal photos for AI-estimated calorie and macro breakdowns',
        'Photos transmitted securely over HTTPS solely for real-time AI analysis',
      ],
    },
    {
      id: 'country-budget-diet',
      title: 'Country & Budget Diet Plans',
      icon: 'Wallet',
      description:
        'Weight loss and weight gain meal plans built around affordable local foods.',
      details: [
        'Personalized meal plans tailored to your selected country and budget',
        'Supports both weight loss and weight gain fitness goals',
        'Uses accessible, everyday local ingredients',
      ],
    },
    {
      id: 'timers-workouts-water',
      title: 'Cooking Timers, Grocery Lists, Workouts & Water Reminders',
      icon: 'Timer',
      description:
        'Hands-free voice/timer cooking mode plus daily fitness and hydration tracking.',
      details: [
        'Hands-free cooking mode with voice assistance and step timers',
        'Smart grocery lists synced with your meal plan',
        'Daily workout routines and hydration / water intake reminders',
      ],
    },
  ],
  healthDisclaimer:
    'All recipes, calorie counts, weight-loss/weight-gain meal plans, and exercise routines generated in RISALA360: Fitness Hub are AI-generated estimates provided for general informational and fitness purposes only. They do not constitute medical advice, diagnosis, or treatment. Consult a qualified healthcare professional before starting any new diet or workout program.',
  privacyPolicy: {
    effectiveDate: 'December 13, 2026',
    intro:
      'Risala Global LLC ("we," "our," or "us") operates the RISALA360: Fitness Hub mobile application. This Privacy Policy explains how we collect, use, and protect your data.',
    items: [
      {
        title: 'Account & Profile Data',
        text: 'When you register, we collect your email address and preferences (selected language, country, weight goals, and water intake logs) to sync your app experience.',
      },
      {
        title: 'Camera & Photo Uploads',
        text: 'When you use the Photo Check feature to scan fridge ingredients or meals, your photo is transmitted securely via HTTPS for real-time AI analysis to generate recipes or calorie estimates. We do not sell your photos or use them for advertising.',
      },
      {
        title: 'Payments & Subscriptions',
        text: 'All subscriptions and in-app purchases are processed securely through Google Play Billing. We do not collect or store your credit card or banking information.',
      },
      {
        title: 'Third-Party Service Providers',
        text: 'We use trusted providers—including Supabase (database and authentication), Google Gemini API (AI recipe, diet, and image processing), and RevenueCat / Google Play (subscription management)—solely to operate app features.',
      },
      {
        title: "Children's Privacy",
        text: 'This app is not intended for children under 13, and we do not knowingly collect data from children under 13.',
      },
      {
        title: 'Contact Us',
        text: 'For privacy questions or data requests, contact support@risala360.com.',
      },
    ],
  },
  accountDeletion: {
    intro:
      'Users can permanently delete their account and all associated data (saved recipes, diet plans, grocery lists, and logs) at any time using either method:',
    methods: [
      {
        title: 'In-App Deletion',
        text: 'Open RISALA360: Fitness Hub, go to Settings / Profile, and tap Delete Account. All user data is deleted immediately.',
      },
      {
        title: 'Email Deletion Request',
        text: 'Email support@risala360.com from your registered email address with the subject "Delete My Account". Risala Global LLC will permanently erase your account and all stored data within 7 business days.',
      },
    ],
  },
  faqs: [
    {
      question: 'What is RISALA360: Fitness Hub?',
      answer:
        'RISALA360: Fitness Hub is an all-in-one AI kitchen, budget meal planner, workout, and hydration companion mobile application for Android on Google Play.',
    },
    {
      question: 'Which languages are supported inside the app?',
      answer:
        'Recipes and meal guidance support English, Urdu, Arabic, Hindi, and Spanish, including Right-to-Left (RTL) display support for Arabic and Urdu.',
    },
    {
      question: 'How does AI Photo Check handle my photos?',
      answer:
        'Photos uploaded in Photo Check are transmitted securely via HTTPS for real-time AI analysis to suggest recipes or estimate calories. We do not sell your photos or use them for advertising.',
    },
    {
      question: 'How are subscriptions and payments processed?',
      answer:
        'All subscriptions and in-app purchases are processed securely through Google Play Billing (managed with RevenueCat / Google Play). Risala Global LLC does not collect or store your credit card or banking information.',
    },
    {
      question: 'How can I delete my account and stored data?',
      answer:
        'You can tap Delete Account directly inside Settings / Profile in the app for immediate deletion, or email support@risala360.com with the subject "Delete My Account" and we will erase all stored data within 7 business days.',
    },
  ],
};
