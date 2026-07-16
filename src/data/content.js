// Real content scraped from yatrisathi.in (for an exact clone).

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Plans", to: "/plans" },
];

// ---------- ABOUT PAGE ----------
export const ABOUT_INTRO = {
  eyebrow: "GET TO KNOW MORE",
  title: "ABOUT US",
  paras: [
    "We're not just any mobility app; we're the customer's best friend, here to make community life easier and safer.With our Open Mobility initiative, we're like the cool kids on the block. We operate on the Beckn Protocol, an open-source network that lets multiple mobility providers thrive harmoniously. Talk about options galore for customers!",
    "The West Bengal government manages our app, which assures a secure ecosystem for drivers and improved consumer experiences.",
    "Yatri Sathi is built partnering with Juspay, the master of success stories like Namma Yatri in Bengaluru and Yatri in Kochi. We're bringing that same magic here to make mobility a joyous affair!",
  ],
};

// Sections alternate background: white → navy → white. No download buttons (matches original).
export const ABOUT_SECTIONS = [
  {
    title: "Yatri Sathi App",
    divider: true,
    dark: false,
    paras: [
      "Yatri Sathi is the first open network mobility application designed to offer passengers multi-modal services that are direct payment enabled! Cab drivers are the first of many service providers to say goodbye to issues and hello to our mobility network.",
      "This application is built on the common network standards defined by ONDC built on the Beckn protocol (open source). The common network standards enable any buyer app that follows the rules to offer rides and work together smoothly.",
    ],
    img: "/img/driverOnboard-YatriSathi.png",
  },
  {
    title: "Open Mobility",
    divider: false,
    dark: true,
    paras: [
      "Open mobility as the name suggests is an open network where any mode of transport can contribute to provide services to commuters thereby removing the dependency on any third party organizations. The common network standards allows for interoperability for any buyer app compliant with the network standards to offer rides. The network allows for all forms of mobility operators ranging from auto rickshaws, taxis and public transport to coexist.",
    ],
    img: "/img/location-YatriSathi.png",
  },
  {
    title: "Our Vision",
    divider: true,
    dark: false,
    paras: [
      "Yatri Sathi is poised to provide hassle-free, safe and secure mobility options right on the finger tips, allowing the people of Kolkata to experience a world where your commute is a breeze, options are limitless, and direct payments the talk of the city!",
      "Cab drivers are the initiative's first contributors. Any cab driver can finish the KYC verification process and begin utilising Yatri Sathi.",
    ],
    img: "/img/vision-YatriSathi.png",
  },
];

// ---------- PLANS PAGE ----------
export const PLANS_HERO = {
  title: "Yatri Sathi Driver Plans",
  body: "To ensure Yatri Sathi continues to make a positive impact to the rides ecosystem and to maintain our commitment to zero-commission rides and 100% direct payment, we've introduced Yatri Sathi Subscription Plan for drivers. This is a small fee that we'll be collecting from our driver partners to cover basic costs of running their beloved app.",
  benefits: [
    "ZERO commission",
    "Earn Today, Pay Tomorrow",
    "Pay only if you take rides",
  ],
  img: "/img/limitedOffer-YatriSathi.svg",
};

export const PLANS_FAQ = [
  {
    q: "What is Yatri Sathi Subscription Plan?",
    a: "To maintain the Yatri Sathi app, we are currently incurring expenses for maps, servers, and other technology related infrastructure costs. Although we're continually trying to lower these costs of running the app, we are requesting the driver community to pay a nominal subscription fee for the maintenance of the app. The plan is priced at a small amount on per ride basis.",
  },
  { q: "Why should I subscribe? What are the benefits?" },
  { q: "How much does the subscription cost? When will the payment be due?" },
  { q: "How do I sign up for the subscription?" },
  { q: "Can I cancel my subscription at any time?" },
  { q: "Will I still get rides if I don't subscribe to Autopay?" },
  { q: "How will the subscription affect my earnings?" },
  { q: "What happens if I have technical issues with the subscription?" },
  { q: "Is there a free trial period for the subscription?" },
  { q: "Are there any offers on the Subscription?" },
  {
    q: "Will there be any changes in the payment process for riders or passengers?",
  },
  {
    q: "Is the subscription available for all rides? Will I be charged Subscription for the Special zones rides as well?",
  },
  {
    q: "Will the Booth charges at the Special Zones continue to be charged after Subscription Plans are introduced?",
  },
  { q: "How to resume a paused Autopay mandate?" },
  { q: "What happens if I miss a subscription payment?" },
  { q: "Why am I not able to set up my Autopay using UPI app?" },
];

// Scrolling stats ticker (dark bar under navbar)
export const TICKER_STATS = [
  { label: "Driver Earnings", value: "₹5,14,65,27,436" },
  { label: "Enabled Drivers", value: "1,53,521" },
  { label: "Registered Users", value: "50,56,825" },
  { label: "Completed Trips", value: "1,93,59,653" },
];

// Image + text feature sections (image always on the right; some are dark)
export const FEATURE_SECTIONS = [
  {
    id: "about",
    titleTop: "You pay less.",
    titleBottom: "Drivers earn more.",
    body: "Yatri Sathi is a Direct-to-Driver app. There is no commission or middle-men. What you pay goes 100% to the Driver and their family!",
    img: "/img/autoMap-YatriSathi.png",
    dark: false,
    cls: {
      h: "min-[1339px]:mt-[5.5rem]",
      p: "min-[1339px]:mb-[1.95rem] min-[1339px]:leading-[1.61] leading-[1.4] mb-[2.1rem]",
      img: "min-[1339px]:w-[443px] min-[1339px]:h-[295px] w-[557px] h-[372.14px] min-[1339px]:mt-[5.86rem]",
    },
  },
  {
    id: "safe",
    titleTop: "Fast, Easy and",
    titleBottom: "Safe Rides",
    body: "Blazingly fast, super-easy app to book rides. Door-step pickups by trusted drivers for your safe ride.",
    img: "/img/onboarding-YatriSathi.png",
    dark: true,
    cls: {
      h: "min-[1339px]:mt-[8.2rem]",
      p: "mb-[1.97rem] min-[1339px]:leading-[1.6] leading-[1.4]",
      img: "min-[1339px]:w-[443px] min-[1339px]:h-[313px] w-[557px] h-[392.69px] min-[1339px]:mt-[8.6rem] ",
    },
  },
  {
    id: "govt",
    titleTop: "By the Govt.",
    titleBottom: "For the People",
    body: "A customer friendly app by the Govt. of WB in collaboration with leading tech companies. Creating a symbiotic community.",
    img: "/img/driver-YatriSathi.png",
    dark: false,
    cls: { h: "min-[1339px]:mt-[7.05rem]" },
  },
];

// Footer link columns
export const FOOTER_COLS = [
  { heading: "Product", links: ["Rider App", "Driver App"] },
  {
    heading: "About Us",
    links: ["Who We Are", "Privacy Policy", "Terms of Use"],
  },
];

// "Open, Hi-Tech, Sustainable" section stats
export const OPEN_STATS = [
  { label: "Completed Trips", value: "1,93,59,653", delta: "19,823" },
  { label: "Enabled Drivers", value: "1,53,521", delta: "140" },
  { label: "Registered Users", value: "50,56,825", delta: "3,349" },
];

// How it works — rider steps
export const RIDER_STEPS = [
  {
    img: "/img/rider-1-YatriSathi.png",
    title: "Book",
    desc: "Choose a ride and driver",
  },
  {
    img: "/img/rider-2-YatriSathi.png",
    title: "Ride",
    desc: "Travel safe to your destination",
  },
  {
    img: "/img/rider-3-YatriSathi.png",
    title: "Pay Directly",
    desc: "100% fare goes to the driver",
  },
];

export const STORE_LINKS = {
  play: "https://play.google.com/store/apps/details?id=in.juspay.jatrisaathi",
  app: "https://apps.apple.com/in/app/yatri-sathi/id6451491581",
};

export const CONTACT = {
  email: "yatrisathi.support@wb.gov.in",
  riderPhone: "033 4440 0033",
  driverPhone: "033 4440 0030",
  address:
    "Department of Information Technology & Electronics, Government of West Bengal, Monibhandar (5th and 6th floor), Premise of Webel Bhavan, Block - EP & GP, Sector-V, Salt Lake, Kolkata - 700 091",
};
