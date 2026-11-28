/**
 * ToolsSphere Production Backend — Vercel Serverless Function (/api/index.js)
 *
 * Vercel Environment Variables:
 *   - CASHFREE_APP_ID     : Cashfree Live App ID
 *   - CASHFREE_SECRET_KEY : Cashfree Live Secret Key
 *   - CASHFREE_ENV        : "production" (or "sandbox")
 *   - REMOVEBG_KEYS       : 6 remove.bg API keys comma-separated
 *   - POOF_KEYS           : 5 poof.bg API keys comma-separated
 *   - AICREDITS_API_KEY   : AICredits API Key (sk-...) for AI Image Generator & Product Studio Luxury Scenes
 *   - GOOGLE_CLIENT_ID    : Optional Google OAuth Web Client ID
 *   - BREVO_API_KEY       : Optional Brevo API Key for 6-Digit Email OTP
 *   - RESEND_API_KEY      : Optional Resend API Key for 6-Digit Email OTP
 *   - KV_REST_API_URL     : Optional Upstash / Vercel KV REST URL
 *   - KV_REST_API_TOKEN   : Optional Upstash / Vercel KV REST Token
 */

const crypto = require("crypto");

const PACKS = {
  plan_39:  { amount: 39,  credits: 45,  refReward: 3,  noExpiry: true, label: "ToolsSphere Starter (45 Credits)" },
  plan_79:  { amount: 79,  credits: 100, refReward: 6,  noExpiry: true, label: "ToolsSphere Creator (100 Credits)" },
  plan_139: { amount: 139, credits: 180, refReward: 10, noExpiry: true, label: "ToolsSphere Pro (180 Credits)" },
  plan_299: { amount: 299, credits: 450, refReward: 20, noExpiry: true, label: "ToolsSphere Studio Max (450 Credits)" }
};

// Country currency & +30% international pricing map (Starter ₹50 anchored at $1 USD)
const COUNTRY_PRICING = {
  "IN": {
    "name": "India",
    "currency": "INR",
    "symbol": "₹",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 50,
      "seller_pro_150": 150,
      "catalog_pro_300": 300,
      "brand_studio_600": 600,
      "wholesale_1000": 1000
    }
  },
  "US": {
    "name": "United States",
    "currency": "USD",
    "symbol": "$",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 1.0,
      "seller_pro_150": 2.5,
      "catalog_pro_300": 5.0,
      "brand_studio_600": 9.5,
      "wholesale_1000": 15.0
    }
  },
  "GB": {
    "name": "United Kingdom",
    "currency": "GBP",
    "symbol": "£",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 0.8,
      "seller_pro_150": 2.0,
      "catalog_pro_300": 4.0,
      "brand_studio_600": 7.6,
      "wholesale_1000": 12.0
    }
  },
  "EU": {
    "name": "European Union (EUR)",
    "currency": "EUR",
    "symbol": "€",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 0.95,
      "seller_pro_150": 2.4,
      "catalog_pro_300": 4.75,
      "brand_studio_600": 9.0,
      "wholesale_1000": 14.25
    }
  },
  "DE": {
    "name": "Germany",
    "currency": "EUR",
    "symbol": "€",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 0.95,
      "seller_pro_150": 2.4,
      "catalog_pro_300": 4.75,
      "brand_studio_600": 9.0,
      "wholesale_1000": 14.25
    }
  },
  "FR": {
    "name": "France",
    "currency": "EUR",
    "symbol": "€",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 0.95,
      "seller_pro_150": 2.4,
      "catalog_pro_300": 4.75,
      "brand_studio_600": 9.0,
      "wholesale_1000": 14.25
    }
  },
  "IT": {
    "name": "Italy",
    "currency": "EUR",
    "symbol": "€",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 0.95,
      "seller_pro_150": 2.4,
      "catalog_pro_300": 4.75,
      "brand_studio_600": 9.0,
      "wholesale_1000": 14.25
    }
  },
  "ES": {
    "name": "Spain",
    "currency": "EUR",
    "symbol": "€",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 0.95,
      "seller_pro_150": 2.4,
      "catalog_pro_300": 4.75,
      "brand_studio_600": 9.0,
      "wholesale_1000": 14.25
    }
  },
  "NL": {
    "name": "Netherlands",
    "currency": "EUR",
    "symbol": "€",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 0.95,
      "seller_pro_150": 2.4,
      "catalog_pro_300": 4.75,
      "brand_studio_600": 9.0,
      "wholesale_1000": 14.25
    }
  },
  "IE": {
    "name": "Ireland",
    "currency": "EUR",
    "symbol": "€",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 0.95,
      "seller_pro_150": 2.4,
      "catalog_pro_300": 4.75,
      "brand_studio_600": 9.0,
      "wholesale_1000": 14.25
    }
  },
  "AE": {
    "name": "United Arab Emirates",
    "currency": "AED",
    "symbol": "AED ",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 3.7,
      "seller_pro_150": 9.25,
      "catalog_pro_300": 18.5,
      "brand_studio_600": 35.15,
      "wholesale_1000": 55.5
    }
  },
  "SA": {
    "name": "Saudi Arabia",
    "currency": "SAR",
    "symbol": "SAR ",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 3.75,
      "seller_pro_150": 9.4,
      "catalog_pro_300": 18.75,
      "brand_studio_600": 35.6,
      "wholesale_1000": 56.25
    }
  },
  "QA": {
    "name": "Qatar",
    "currency": "QAR",
    "symbol": "QAR ",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 3.65,
      "seller_pro_150": 9.1,
      "catalog_pro_300": 18.25,
      "brand_studio_600": 34.7,
      "wholesale_1000": 54.75
    }
  },
  "KW": {
    "name": "Kuwait",
    "currency": "KWD",
    "symbol": "KWD ",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 0.3,
      "seller_pro_150": 0.8,
      "catalog_pro_300": 1.55,
      "brand_studio_600": 2.95,
      "wholesale_1000": 4.65
    }
  },
  "BH": {
    "name": "Bahrain",
    "currency": "BHD",
    "symbol": "BHD ",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 0.4,
      "seller_pro_150": 0.95,
      "catalog_pro_300": 1.9,
      "brand_studio_600": 3.6,
      "wholesale_1000": 5.7
    }
  },
  "OM": {
    "name": "Oman",
    "currency": "OMR",
    "symbol": "OMR ",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 0.4,
      "seller_pro_150": 1.0,
      "catalog_pro_300": 1.95,
      "brand_studio_600": 3.7,
      "wholesale_1000": 5.85
    }
  },
  "CA": {
    "name": "Canada",
    "currency": "CAD",
    "symbol": "CA$",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 1.4,
      "seller_pro_150": 3.5,
      "catalog_pro_300": 7.0,
      "brand_studio_600": 13.3,
      "wholesale_1000": 21.0
    }
  },
  "AU": {
    "name": "Australia",
    "currency": "AUD",
    "symbol": "A$",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 1.55,
      "seller_pro_150": 3.9,
      "catalog_pro_300": 7.75,
      "brand_studio_600": 14.7,
      "wholesale_1000": 23.25
    }
  },
  "NZ": {
    "name": "New Zealand",
    "currency": "NZD",
    "symbol": "NZ$",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 1.7,
      "seller_pro_150": 4.25,
      "catalog_pro_300": 8.5,
      "brand_studio_600": 16.15,
      "wholesale_1000": 25.5
    }
  },
  "SG": {
    "name": "Singapore",
    "currency": "SGD",
    "symbol": "S$",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 1.35,
      "seller_pro_150": 3.4,
      "catalog_pro_300": 6.75,
      "brand_studio_600": 12.8,
      "wholesale_1000": 20.25
    }
  },
  "MY": {
    "name": "Malaysia",
    "currency": "MYR",
    "symbol": "RM ",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 4.5,
      "seller_pro_150": 11.25,
      "catalog_pro_300": 22.5,
      "brand_studio_600": 42.75,
      "wholesale_1000": 67.5
    }
  },
  "JP": {
    "name": "Japan",
    "currency": "JPY",
    "symbol": "¥",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 155,
      "seller_pro_150": 390,
      "catalog_pro_300": 800,
      "brand_studio_600": 1450,
      "wholesale_1000": 2300
    }
  },
  "KR": {
    "name": "South Korea",
    "currency": "KRW",
    "symbol": "₩",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 1400,
      "seller_pro_150": 3500,
      "catalog_pro_300": 7000,
      "brand_studio_600": 13500,
      "wholesale_1000": 21000
    }
  },
  "HK": {
    "name": "Hong Kong",
    "currency": "HKD",
    "symbol": "HK$",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 7.8,
      "seller_pro_150": 19.5,
      "catalog_pro_300": 39.0,
      "brand_studio_600": 74.1,
      "wholesale_1000": 117.0
    }
  },
  "TW": {
    "name": "Taiwan",
    "currency": "TWD",
    "symbol": "NT$",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 32,
      "seller_pro_150": 80,
      "catalog_pro_300": 160,
      "brand_studio_600": 305,
      "wholesale_1000": 480
    }
  },
  "TH": {
    "name": "Thailand",
    "currency": "THB",
    "symbol": "฿",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 35,
      "seller_pro_150": 88,
      "catalog_pro_300": 175,
      "brand_studio_600": 330,
      "wholesale_1000": 500
    }
  },
  "ID": {
    "name": "Indonesia",
    "currency": "IDR",
    "symbol": "Rp ",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 16000,
      "seller_pro_150": 40000,
      "catalog_pro_300": 80000,
      "brand_studio_600": 152000,
      "wholesale_1000": 240000
    }
  },
  "PH": {
    "name": "Philippines",
    "currency": "PHP",
    "symbol": "₱",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 58,
      "seller_pro_150": 145,
      "catalog_pro_300": 290,
      "brand_studio_600": 550,
      "wholesale_1000": 850
    }
  },
  "VN": {
    "name": "Vietnam",
    "currency": "VND",
    "symbol": "₫",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 25500,
      "seller_pro_150": 64000,
      "catalog_pro_300": 127500,
      "brand_studio_600": 242000,
      "wholesale_1000": 382500
    }
  },
  "BD": {
    "name": "Bangladesh",
    "currency": "BDT",
    "symbol": "৳",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 120,
      "seller_pro_150": 300,
      "catalog_pro_300": 600,
      "brand_studio_600": 1150,
      "wholesale_1000": 1800
    }
  },
  "NP": {
    "name": "Nepal",
    "currency": "NPR",
    "symbol": "रू ",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 135,
      "seller_pro_150": 340,
      "catalog_pro_300": 700,
      "brand_studio_600": 1300,
      "wholesale_1000": 2000
    }
  },
  "LK": {
    "name": "Sri Lanka",
    "currency": "LKR",
    "symbol": "Rs ",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 300,
      "seller_pro_150": 750,
      "catalog_pro_300": 1500,
      "brand_studio_600": 2850,
      "wholesale_1000": 4500
    }
  },
  "BT": {
    "name": "Bhutan",
    "currency": "BTN",
    "symbol": "Nu.",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 85,
      "seller_pro_150": 210,
      "catalog_pro_300": 425,
      "brand_studio_600": 800,
      "wholesale_1000": 1300
    }
  },
  "MV": {
    "name": "Maldives",
    "currency": "MVR",
    "symbol": "Rf ",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 15.5,
      "seller_pro_150": 38.75,
      "catalog_pro_300": 77.5,
      "brand_studio_600": 147.25,
      "wholesale_1000": 232.5
    }
  },
  "CH": {
    "name": "Switzerland",
    "currency": "CHF",
    "symbol": "CHF ",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 0.9,
      "seller_pro_150": 2.25,
      "catalog_pro_300": 4.5,
      "brand_studio_600": 8.55,
      "wholesale_1000": 13.5
    }
  },
  "SE": {
    "name": "Sweden",
    "currency": "SEK",
    "symbol": "kr ",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 11,
      "seller_pro_150": 28,
      "catalog_pro_300": 55,
      "brand_studio_600": 105,
      "wholesale_1000": 165
    }
  },
  "NO": {
    "name": "Norway",
    "currency": "NOK",
    "symbol": "kr ",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 11,
      "seller_pro_150": 28,
      "catalog_pro_300": 55,
      "brand_studio_600": 105,
      "wholesale_1000": 165
    }
  },
  "DK": {
    "name": "Denmark",
    "currency": "DKK",
    "symbol": "kr ",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 7.0,
      "seller_pro_150": 17.5,
      "catalog_pro_300": 35.0,
      "brand_studio_600": 66.5,
      "wholesale_1000": 105.0
    }
  },
  "PL": {
    "name": "Poland",
    "currency": "PLN",
    "symbol": "zł ",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 4.0,
      "seller_pro_150": 10.0,
      "catalog_pro_300": 20.0,
      "brand_studio_600": 38.0,
      "wholesale_1000": 60.0
    }
  },
  "CZ": {
    "name": "Czech Republic",
    "currency": "CZK",
    "symbol": "Kč ",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 24,
      "seller_pro_150": 60,
      "catalog_pro_300": 120,
      "brand_studio_600": 230,
      "wholesale_1000": 360
    }
  },
  "HU": {
    "name": "Hungary",
    "currency": "HUF",
    "symbol": "Ft ",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 380,
      "seller_pro_150": 950,
      "catalog_pro_300": 1900,
      "brand_studio_600": 3600,
      "wholesale_1000": 5500
    }
  },
  "RO": {
    "name": "Romania",
    "currency": "RON",
    "symbol": "lei ",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 4.7,
      "seller_pro_150": 11.75,
      "catalog_pro_300": 23.5,
      "brand_studio_600": 44.65,
      "wholesale_1000": 70.5
    }
  },
  "TR": {
    "name": "Turkey",
    "currency": "TRY",
    "symbol": "₺",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 35,
      "seller_pro_150": 88,
      "catalog_pro_300": 175,
      "brand_studio_600": 330,
      "wholesale_1000": 500
    }
  },
  "IL": {
    "name": "Israel",
    "currency": "ILS",
    "symbol": "₪",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 3.7,
      "seller_pro_150": 9.25,
      "catalog_pro_300": 18.5,
      "brand_studio_600": 35.15,
      "wholesale_1000": 55.5
    }
  },
  "BR": {
    "name": "Brazil",
    "currency": "BRL",
    "symbol": "R$",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 5.8,
      "seller_pro_150": 14.5,
      "catalog_pro_300": 29.0,
      "brand_studio_600": 55.1,
      "wholesale_1000": 87.0
    }
  },
  "MX": {
    "name": "Mexico",
    "currency": "MXN",
    "symbol": "MX$",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 20,
      "seller_pro_150": 50,
      "catalog_pro_300": 100,
      "brand_studio_600": 190,
      "wholesale_1000": 300
    }
  },
  "CO": {
    "name": "Colombia",
    "currency": "COP",
    "symbol": "COL$",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 4400,
      "seller_pro_150": 11000,
      "catalog_pro_300": 22000,
      "brand_studio_600": 42000,
      "wholesale_1000": 66000
    }
  },
  "CL": {
    "name": "Chile",
    "currency": "CLP",
    "symbol": "CLP$",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 1000,
      "seller_pro_150": 2450,
      "catalog_pro_300": 4900,
      "brand_studio_600": 9500,
      "wholesale_1000": 14500
    }
  },
  "ZA": {
    "name": "South Africa",
    "currency": "ZAR",
    "symbol": "R ",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 18,
      "seller_pro_150": 45,
      "catalog_pro_300": 90,
      "brand_studio_600": 170,
      "wholesale_1000": 270
    }
  },
  "NG": {
    "name": "Nigeria",
    "currency": "NGN",
    "symbol": "₦",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 1650,
      "seller_pro_150": 4100,
      "catalog_pro_300": 8000,
      "brand_studio_600": 15500,
      "wholesale_1000": 25000
    }
  },
  "KE": {
    "name": "Kenya",
    "currency": "KES",
    "symbol": "KSh ",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 130,
      "seller_pro_150": 325,
      "catalog_pro_300": 650,
      "brand_studio_600": 1250,
      "wholesale_1000": 1950
    }
  },
  "EG": {
    "name": "Egypt",
    "currency": "EGP",
    "symbol": "EGP ",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 50,
      "seller_pro_150": 125,
      "catalog_pro_300": 250,
      "brand_studio_600": 475,
      "wholesale_1000": 750
    }
  },
  "GH": {
    "name": "Ghana",
    "currency": "GHS",
    "symbol": "₵",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 16.0,
      "seller_pro_150": 40.0,
      "catalog_pro_300": 80.0,
      "brand_studio_600": 152.0,
      "wholesale_1000": 240.0
    }
  },
  "MU": {
    "name": "Mauritius",
    "currency": "MUR",
    "symbol": "Rs ",
    "decimals": 0,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 46,
      "seller_pro_150": 115,
      "catalog_pro_300": 230,
      "brand_studio_600": 435,
      "wholesale_1000": 700
    }
  },
  "INTL": {
    "name": "Other Country (USD)",
    "currency": "USD",
    "symbol": "$",
    "decimals": 2,
    "cashfreeDirect": true,
    "prices": {
      "starter_50": 1.0,
      "seller_pro_150": 2.5,
      "catalog_pro_300": 5.0,
      "brand_studio_600": 9.5,
      "wholesale_1000": 15.0
    }
  }
};

const EUROZONE_CODES = new Set(["AT", "PT", "FI", "GR", "LU", "SK", "SI", "EE", "LV", "LT", "CY", "MT", "HR", "BE"]);

function normalizeCountryCode(rawCode) {
  const code = String(rawCode || "IN").trim().toUpperCase();
  if (COUNTRY_PRICING[code]) return code;
  if (EUROZONE_CODES.has(code)) return "EU";
  return "INTL";
}

const REWARD_MILESTONES = {
  ref_5:        { type: "signups", target: 5,   credits: 2,  title: "5 Verified Referrals Bonus" },
  ach_share_10: { type: "shares",  target: 10,  credits: 2,  title: "Achievement 1: Outreach Pioneer (10 Shares)" },
  ach_login_30: { type: "signups", target: 30,  credits: 8,  title: "Achievement 2 (Tier 1): 30 Verified Logins" },
  ach_login_50: { type: "signups", target: 50,  credits: 15, title: "Achievement 2 (Tier 2): 50 Verified Logins" },
  ach_login_100:{ type: "signups", target: 100, credits: 30, title: "Achievement 2 (Tier 3): 100 Verified Logins" }
};

const memoryStore = new Map();

function normalizePhoneStrict(rawPhone) {
  const digits = String(rawPhone || "").replace(/\D+/g, "");
  // Support 10-digit Indian mobile or 91 + 10-digit Indian mobile (or 10-15 digit international)
  if (/^91[6-9]\d{9}$/.test(digits)) {
    return "+" + digits;
  }
  if (/^[6-9]\d{9}$/.test(digits)) {
    return "+91" + digits;
  }
  if (/^[1-9]\d{9,14}$/.test(digits)) {
    return "+" + digits;
  }
  return "";
}

function normalizeEmailStrict(raw) {
  return String(raw || "").trim().toLowerCase();
}

async function appendAdminActivity(entry) {
  if (!entry) return;
  const idx = (await storeGet("admin:activity_index")) || [];
  const list = Array.isArray(idx) ? idx : [];
  list.unshift({
    id: "act_" + Date.now().toString(36) + "_" + crypto.randomBytes(3).toString("hex"),
    type: String(entry.type || "event"), // "login" | "logout" | "order" | "tool" | "credit_adjust"
    email: normalizeEmailStrict(entry.email || "guest"),
    name: String(entry.name || "").trim(),
    detail: String(entry.detail || "").trim(),
    creditsDelta: Number.isFinite(Number(entry.creditsDelta)) ? Number(entry.creditsDelta) : 0,
    creditsAfter: Number.isFinite(Number(entry.creditsAfter)) ? Number(entry.creditsAfter) : null,
    ts: Date.now()
  });
  await storeSet("admin:activity_index", list.slice(0, 400));
}

async function indexAdminUser(profile) {
  if (!profile || !profile.email) return;
  const email = String(profile.email).toLowerCase().trim();
  const idx = (await storeGet("admin:users_index")) || [];
  const summary = {
    email,
    uid: profile.uid || "",
    name: profile.name || email.split("@")[0],
    provider: profile.provider || "email_otp",
    country: profile.country || "IN",
    credits: normCr(profile.credits),
    ordersCount: Array.isArray(profile.orders) ? profile.orders.length : 0,
    totalPaidInr: Array.isArray(profile.orders)
      ? profile.orders.reduce((s, o) => s + (Number(o.currency === "INR" ? o.amount : 0) || 0), 0)
      : 0,
    refCode: profile.refCode || "",
    referredBy: profile.referredBy || "",
    verifiedSignups: Array.isArray(profile.referredUsers) ? profile.referredUsers.length : 0,
    shareCount: Math.max(0, Math.floor(Number(profile.shareCount) || 0)),
    paidReferrals: Math.max(0, Math.floor(Number(profile.paidReferrals) || 0)),
    totalReferralCreditsEarned: normCr(profile.totalReferralCreditsEarned),
    collectedRewards: Array.isArray(profile.collectedRewards) ? profile.collectedRewards : [],
    updatedAt: profile.updatedAt || Date.now()
  };
  const filtered = Array.isArray(idx) ? idx.filter(item => item && item.email !== email) : [];
  filtered.unshift(summary);
  await storeSet("admin:users_index", filtered.slice(0, 500));
}

async function indexAdminOrder(orderObj, buyerEmail = "", referredBy = "", rewardCredits = 0) {
  if (!orderObj || !orderObj.order_id) return;
  const idx = (await storeGet("admin:orders_index")) || [];
  const filtered = Array.isArray(idx) ? idx.filter(o => o && o.order_id !== orderObj.order_id) : [];
  filtered.unshift({
    order_id: orderObj.order_id,
    buyerEmail: buyerEmail || "Guest / Unlinked",
    amount: orderObj.amount,
    currency: orderObj.currency || "INR",
    credits: Number(orderObj.credits) || 0,
    referredBy: referredBy || "",
    referralRewardAwarded: normCr(rewardCredits),
    date: orderObj.date || new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit" }),
    recordedAt: Date.now()
  });
  await storeSet("admin:orders_index", filtered.slice(0, 500));
}

function getProvidedAdminSecret(webReq, body) {
  const hdrSecret = String(webReq?.headers?.["x-admin-secret"] || webReq?.headers?.get?.("x-admin-secret") || "").trim();
  const bodySecret = String(body?.adminSecret || "").trim();
  return hdrSecret || bodySecret;
}

function verifyAdminSecret(webReq, body) {
  const expected = String(process.env.ADMIN_SECRET || "").trim();
  if (!expected || expected.length < 6) {
    return { ok: false, status: 503, error: "ADMIN_SECRET is not configured in Vercel Environment Variables yet." };
  }
  const provided = getProvidedAdminSecret(webReq, body);
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (!provided || a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { ok: false, status: 401, error: "Invalid Admin Secret key." };
  }
  return { ok: true };
}



function normCr(val) {
  const n = Number(val);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.round(n * 10) / 10;
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(data));
}

async function readRawBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

function getCashfreeBaseUrl() {
  return (process.env.CASHFREE_ENV || "production").toLowerCase() === "sandbox"
    ? "https://sandbox.cashfree.com/pg"
    : "https://api.cashfree.com/pg";
}

function parseEnvKeys(...envVals) {
  return envVals
    .filter(Boolean)
    .join(",")
    .split(/[\s,]+/)
    .map(k => k.replace(/^["']+|["']+$/g, "").trim())
    .filter(Boolean);
}

function getAiCreditsKeys() {
  return parseEnvKeys(process.env.AICREDITS_KEYS, process.env.AICREDITS_API_KEY);
}

function getNeroKeys() {
  return parseEnvKeys(process.env.NERO_KEYS, process.env.NERO_API_KEY);
}

function getRemoveBgKeys() {
  return parseEnvKeys(process.env.REMOVEBG_KEYS);
}

function getPoofKeys() {
  return parseEnvKeys(process.env.POOF_KEYS, process.env.POOF_API_KEY);
}

function getSigningSecret() {
  return process.env.AUTH_SECRET || process.env.CASHFREE_SECRET_KEY || process.env.AICREDITS_API_KEY || "toolsphere_verified_secret_2026";
}

function signPayload(obj) {
  const json = JSON.stringify(obj);
  const b64 = Buffer.from(json, "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", getSigningSecret()).update(b64).digest("base64url").slice(0, 28);
  return `SPX2.${b64}.${sig}`;
}

function verifySignedToken(token) {
  if (!token || typeof token !== "string" || !token.startsWith("SPX2.")) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [, b64, sig] = parts;
  const expected = crypto.createHmac("sha256", getSigningSecret()).update(b64).digest("base64url").slice(0, 28);
  if (sig !== expected) return null;
  try {
    return JSON.parse(Buffer.from(b64, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

function hashOtp(email, otp, exp) {
  return crypto
    .createHmac("sha256", getSigningSecret())
    .update(`otp:${String(email).toLowerCase().trim()}:${String(otp).trim()}:${exp}`)
    .digest("hex")
    .slice(0, 32);
}

function makeRefCode(email) {
  return "SP" + crypto.createHash("sha256").update("ref:" + String(email).toLowerCase().trim()).digest("hex").slice(0, 6).toUpperCase();
}

async function storeGet(key) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    try {
      const r = await fetch(`${url}/get/${encodeURIComponent(key)}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const d = await r.json();
      if (d && d.result) {
        // Tolerate double-encoded values (JSON string that itself contains JSON)
        let v = d.result;
        for (let i = 0; i < 3 && typeof v === "string"; i++) {
          try { v = JSON.parse(v); } catch (_) { break; }
        }
        if (v !== null && v !== undefined && typeof v !== "string") return v;
      }
    } catch (_) {}
  }
  return memoryStore.has(key) ? memoryStore.get(key) : null;
}

async function storeSet(key, val) {
  memoryStore.set(key, val);
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    try {
      await fetch(`${url}/set/${encodeURIComponent(key)}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(JSON.stringify(val))
      });
      return true;
    } catch (_) {
      return false;
    }
  }
  return true;
}

const DISPOSABLE_EMAIL_DOMAINS = new Set([
  "mailinator.com", "guerrillamail.com", "guerrillamail.org", "guerrillamail.net",
  "guerrillamail.biz", "guerrillamail.de", "sharklasers.com", "grr.la",
  "10minutemail.com", "10minutemail.net", "10minutemail.org", "minutemail.com",
  "tempmail.com", "temp-mail.org", "temp-mail.io", "tempmail.net", "tmpmail.org", "tmpmail.net",
  "yopmail.com", "yopmail.fr", "yopmail.net", "cool.fr.nf", "jetable.fr.nf",
  "throwawaymail.com", "throwaway.email", "dispostable.com", "maildrop.cc",
  "getnada.com", "nada.email", "trashmail.com", "trashmail.net", "trashmail.me",
  "fakeinbox.com", "fakemail.net", "emailondeck.com", "mohmal.com", "crazymailing.com",
  "burnermail.io", "mailnesia.com", "mintemail.com", "mytemp.email", "getairmail.com",
  "harakirimail.com", "incognitomail.org", "mailcatch.com", "mailexpire.com",
  "mailforspam.com", "mailin8r.com", "mailmetrash.com", "mailmoat.com", "mailnull.com",
  "meltmail.com", "moakt.com", "mytrashmail.com", "nobulk.com", "noclickemail.com",
  "nogmailspam.info", "nomail.xl.cx", "nospam.ze.tc", "nospamfor.us", "nowmymail.com",
  "objectmail.com", "obobbo.com", "oneoffemail.com", "onewaymail.com", "otherinbox.com",
  "owlpic.com", "pookmail.com", "quickinbox.com", "rcpt.at", "recode.me", "recursor.net",
  "regbypass.com", "safe-mail.net", "safersignup.de", "safetymail.info", "sandelf.de",
  "saynotospams.com", "selfdestructingmail.com", "sendspamhere.com", "shiftmail.com",
  "skeefmail.com", "slopsbox.com", "smellfear.com", "snakemail.com", "sneakemail.com",
  "sofort-mail.de", "sogetthis.com", "soodonims.com", "spam.la", "spamavert.com",
  "spambob.net", "spambog.com", "spambog.de", "spambog.ru", "spambox.us", "spamcero.com",
  "spamday.com", "spamex.com", "spamfree24.org", "spamgourmet.com", "spamherelots.com",
  "spamhole.com", "spaml.com", "spammotel.com", "spamobox.com", "spamspot.com",
  "spamthis.co.uk", "spamtroll.net", "speed.1s.fr", "supergreatmail.com", "suremail.info",
  "teleworm.us", "tempalias.com", "tempe-mail.com", "tempemail.biz", "tempemail.com",
  "tempemail.net", "tempinbox.co.uk", "tempinbox.com", "tempmail.eu", "tempmail2.com",
  "tempmaildemo.com", "tempmailer.com", "tempomail.fr", "temporarily.de", "temporaryemail.net",
  "temporaryforwarding.com", "temporaryinbox.com", "thankyou2010.com", "thisisnotmyrealemail.com",
  "trash-mail.at", "trash-mail.com", "trash-mail.de", "trash2009.com", "trashemail.de",
  "trashymail.com", "tyldd.com", "uggsrock.com", "upliftnow.com", "venompen.com",
  "veryrealemail.com", "viditag.com", "viewcastmedia.com", "webm4il.info", "wegwerfadresse.de",
  "wegwerfemail.de", "wegwerfmail.de", "wegwerfmail.net", "wegwerfmail.org", "wetrainbayarea.com",
  "wh4f.org", "whyspam.me", "willselfdestruct.com", "winemaven.info", "wronghead.com",
  "wuzup.net", "xagloo.com", "xemaps.com", "xents.com", "xmaily.com", "xoxy.net",
  "yep.it", "yogamaven.com", "yuurok.com", "zehnminutenmail.de", "zippymail.info",
  "zoaxe.com", "zoemail.org", "inboxbear.com", "dropmail.me", "tmail.ws", "mail.tm", "mail.gw",
  "internxt.com", "duck.com", "simplelogin.com", "anonaddy.me", "relay.firefox.com"
]);

function validateAllowedEmail(rawEmail) {
  const email = String(rawEmail || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  const parts = email.split("@");
  const local = parts[0] || "";
  const domain = parts[1] || "";

  if (DISPOSABLE_EMAIL_DOMAINS.has(domain) || domain.endsWith(".tk") || domain.endsWith(".ml") || domain.endsWith(".ga") || domain.endsWith(".cf") || domain.endsWith(".gq")) {
    return { ok: false, error: "Temporary or disposable emails are not allowed. Please sign in with Gmail, Outlook, Yahoo, or your business domain email." };
  }
  // Block plus-alias farming on Gmail/Googlemail (e.g. name+1@gmail.com)
  if ((domain === "gmail.com" || domain === "googlemail.com") && local.includes("+")) {
    return { ok: false, error: "Gmail '+' aliases are not allowed for free bonus credits. Please use your primary Gmail address." };
  }
  return { ok: true, email };
}

function generateDeviceSessionId() {
  return "dev_" + Date.now().toString(36) + "_" + crypto.randomBytes(6).toString("hex");
}

function maskEmailAddress(email) {
  const [user, dom] = String(email || "").split("@");
  if (!dom) return email;
  const visible = user.slice(0, 2);
  return `${visible}${"*".repeat(Math.max(2, user.length - 2))}@${dom}`;
}

async function sendOtpEmail(toEmail, otpCode, purpose = "sign in to your ToolsSphere seller account") {
  const subject = `${otpCode} is your ToolsSphere verification code`;
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:460px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:14px;">
      <h2 style="color:#4f46e5;margin:0 0 8px;">ToolsSphere</h2>
      <p style="color:#334155;font-size:14px;">Use this 6-digit verification code to ${escapeHtml(purpose)}:</p>
      <div style="font-size:28px;font-weight:800;letter-spacing:6px;background:#eef2ff;color:#312e81;padding:14px 20px;border-radius:10px;text-align:center;margin:16px 0;">
        ${otpCode}
      </div>
      <p style="color:#64748b;font-size:12px;">This code expires in 10 minutes. For security, signing in on a new browser will automatically log out your previous session.</p>
    </div>
  `;

  if (process.env.RESEND_API_KEY) {
    const fromAddr = process.env.OTP_FROM_EMAIL || "ToolsSphere <onboarding@resend.dev>";
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ from: fromAddr, to: [toEmail], subject, html })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.message || "Unable to send verification email.");
    return true;
  }

  if (process.env.BREVO_API_KEY) {
    const senderEmail = process.env.OTP_FROM_EMAIL || "noreply@toolsphere.online";
    const r = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": process.env.BREVO_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        sender: { name: "ToolsSphere", email: senderEmail },
        to: [{ email: toEmail }],
        subject,
        htmlContent: html
      })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.message || "Unable to send verification email.");
    return true;
  }

  throw new Error("Email OTP is not configured on the server yet. Please use Google Sign-In or contact support.");
}


/**
 * Idempotent, server-authoritative credit grant for a PAID order.
 * Idempotency is keyed ONLY on the server-side claim `paid_order:<id>.credited`
 * (never on client-supplied order lists, which used to "poison" the check and
 * silently skip the credit).
 */
async function creditPaidOrder({ orderId, credits, amount, currency, buyerEmail, fallbackBase, name, canCreate }) {
  const claimKey = `paid_order:${orderId}`;
  const claim = await storeGet(claimKey);
  // Legacy claims have no `credited` flag: they were written after the old flow ran, treat as done.
  const alreadyCredited = Boolean(claim && (claim.credited === true || claim.credited === undefined));
  const orderRecord = {
    order_id: orderId,
    amount,
    currency: currency || "INR",
    credits,
    date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit" })
  };

  let profile = buyerEmail ? await storeGet(`vuser:${buyerEmail}`) : null;

  if (alreadyCredited) {
    return { firstTime: false, profile, orderRecord };
  }

  if (buyerEmail && (profile || canCreate)) {
    if (!profile) {
      // Verified buyer but the cloud profile is missing (KV hiccup / expired memory store):
      // rebuild it so the credit is never lost. Base balance = what the browser reported before payment.
      profile = {
        uid: "spv_" + crypto.createHash("sha256").update(buyerEmail).digest("hex").slice(0, 16),
        email: buyerEmail,
        name: name || buyerEmail.split("@")[0],
        provider: "email_otp",
        country: "IN",
        verified: true,
        welcomeClaimed: true,
        refCode: makeRefCode(buyerEmail),
        credits: normCr(fallbackBase),
        orders: [],
        referredUsers: [],
        collectedRewards: [],
        referralHistory: []
      };
    }
    const prevOrders = Array.isArray(profile.orders) ? profile.orders : [];
    profile.orders = [orderRecord, ...prevOrders.filter(o => o && o.order_id !== orderId)].slice(0, 30);
    profile.credits = normCr((Number(profile.credits) || 0) + credits);
    profile.updatedAt = Date.now();
    await storeSet(`vuser:${buyerEmail}`, profile);
    await storeSet(`refcode:${profile.refCode || makeRefCode(buyerEmail)}`, buyerEmail);
    await storeSet(claimKey, { orderId, buyerEmail, credits, credited: true, at: Date.now() });
    await indexAdminUser(profile);
    return { firstTime: true, profile, orderRecord };
  }

  // Guest / unverified payment: remember it so the credit is granted on the next verified login / verify call.
  await storeSet(claimKey, { orderId, buyerEmail: buyerEmail || "", credits, credited: false, at: Date.now() });
  if (buyerEmail) {
    const pendingList = (await storeGet(`pending_order_credits:${buyerEmail}`)) || [];
    const list = Array.isArray(pendingList) ? pendingList : [];
    if (!list.some(p => p && p.order_id === orderId)) {
      list.unshift({ ...orderRecord, claimed: false });
      await storeSet(`pending_order_credits:${buyerEmail}`, list.slice(0, 20));
    }
  }
  return { firstTime: true, profile: null, orderRecord, guest: true };
}

function buildReferralSummary(userProfile) {
  const referredUsers = Array.isArray(userProfile.referredUsers) ? userProfile.referredUsers : [];
  const verifiedSignups = referredUsers.length;
  const shareCount = Math.max(0, Math.floor(Number(userProfile.shareCount) || 0));
  const collected = Array.isArray(userProfile.collectedRewards) ? userProfile.collectedRewards : [];
  const paidReferrals = Math.max(0, Math.floor(Number(userProfile.paidReferrals) || 0));
  const totalEarned = Math.max(0, Math.floor(Number(userProfile.totalReferralCreditsEarned) || 0));
  const history = Array.isArray(userProfile.referralHistory) ? userProfile.referralHistory.slice(0, 15) : [];

  return {
    refCode: userProfile.refCode,
    referredBy: userProfile.referredBy || "",
    verifiedSignups,
    shareCount,
    paidReferrals,
    totalEarned,
    collected,
    history
  };
}

async function finalizeVerifiedUser({ email, phone, name, picture, provider, country, localCredits, bonusClaimed, incomingRefCode, deviceFingerprint }) {
  const emailCheck = validateAllowedEmail(email);
  if (!emailCheck.ok) {
    throw new Error(emailCheck.error);
  }
  const normEmail = emailCheck.email;
  const uid = "spv_" + crypto.createHash("sha256").update(normEmail).digest("hex").slice(0, 16);
  const myRefCode = makeRefCode(normEmail);

  const cloudUser = await storeGet(`vuser:${normEmail}`);
  const cleanName = String(name || cloudUser?.name || normEmail.split("@")[0]).trim().slice(0, 40);
  const isBrandNewUser = !cloudUser;

  // Device-level anti-abuse check: allow 2 welcome credits for genuine new sign-ups; block repeated multi-account bonus farming from a different email on the same device
  const cleanFp = String(deviceFingerprint || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
  let deviceAlreadyClaimed = false;
  if (cleanFp && isBrandNewUser) {
    const devRecord = await storeGet(`dev_bonus:${cleanFp}`);
    if (devRecord && devRecord.claimed && devRecord.email && devRecord.email !== normEmail) {
      deviceAlreadyClaimed = true;
    }
  }

  const alreadyGotBonus = Boolean(cloudUser?.welcomeClaimed || (isBrandNewUser && deviceAlreadyClaimed));
  const welcomeBonus = alreadyGotBonus ? 0 : 2;

  if (!alreadyGotBonus && cleanFp) {
    await storeSet(`dev_bonus:${cleanFp}`, { claimed: true, email: normEmail, at: Date.now() });
  }

  let validReferredBy = cloudUser?.referredBy || "";
  const cleanIncomingRef = String(incomingRefCode || "").trim().toUpperCase();
  if (isBrandNewUser && !deviceAlreadyClaimed && !validReferredBy && /^SP[A-F0-9]{6}$/.test(cleanIncomingRef) && cleanIncomingRef !== myRefCode) {
    validReferredBy = cleanIncomingRef;
    const referrerEmail = await storeGet(`refcode:${validReferredBy}`);
    if (referrerEmail && referrerEmail !== normEmail) {
      const referrerProfile = await storeGet(`vuser:${referrerEmail}`);
      if (referrerProfile) {
        const refList = Array.isArray(referrerProfile.referredUsers) ? referrerProfile.referredUsers : [];
        if (!refList.includes(uid)) {
          refList.push(uid);
          referrerProfile.referredUsers = refList;
          referrerProfile.updatedAt = Date.now();
          await storeSet(`vuser:${referrerEmail}`, referrerProfile);
        }
      }
    }
  }

  // Grant credits for orders paid before this verified login (guest checkout / unverified buyer).
  let pendingOrderCredits = 0;
  const pendingOrders = (await storeGet(`pending_order_credits:${normEmail}`)) || [];
  const grantedOrders = [];
  for (const po of (Array.isArray(pendingOrders) ? pendingOrders : [])) {
    if (!po || !po.order_id || po.claimed) continue;
    const pClaim = await storeGet(`paid_order:${po.order_id}`);
    const known = Array.isArray(cloudUser?.orders) && cloudUser.orders.some(o => o && o.order_id === po.order_id);
    if (!known && !(pClaim && pClaim.credited === true) && Number(po.credits) > 0) {
      pendingOrderCredits += Number(po.credits);
      grantedOrders.push(po);
      await storeSet(`paid_order:${po.order_id}`, { orderId: po.order_id, buyerEmail: normEmail, credits: Number(po.credits), credited: true, at: Date.now() });
    }
  }
  if (Array.isArray(pendingOrders) && pendingOrders.length) {
    await storeSet(`pending_order_credits:${normEmail}`, []);
  }

  const pendingRefCredits = normCr(cloudUser?.pendingReferralCredits);
  const baseCredits = cloudUser
    ? normCr(cloudUser.credits)
    : normCr(localCredits);
  const finalCredits = normCr(baseCredits + welcomeBonus + pendingRefCredits + pendingOrderCredits);

  const cleanCountry = country ? normalizeCountryCode(country) : (cloudUser?.country || "IN");
  // Rotate activeSessionId so any previous browser logged into this account is automatically signed out!
  const activeSessionId = generateDeviceSessionId();

  const userProfile = {
    uid,
    email: normEmail,
    name: cleanName,
    picture: picture || cloudUser?.picture || "",
    provider,
    country: cleanCountry,
    verified: true,
    welcomeClaimed: true,
    activeSessionId,
    refCode: myRefCode,
    referredBy: validReferredBy,
    referralPurchaseRewarded: Boolean(cloudUser?.referralPurchaseRewarded),
    referredUsers: Array.isArray(cloudUser?.referredUsers) ? cloudUser.referredUsers : [],
    shareCount: Math.max(0, Math.floor(Number(cloudUser?.shareCount) || 0)),
    paidReferrals: Math.max(0, Math.floor(Number(cloudUser?.paidReferrals) || 0)),
    totalReferralCreditsEarned: Math.max(0, Math.floor(Number(cloudUser?.totalReferralCreditsEarned) || 0)),
    pendingReferralCredits: 0,
    collectedRewards: Array.isArray(cloudUser?.collectedRewards) ? cloudUser.collectedRewards : [],
    referralHistory: Array.isArray(cloudUser?.referralHistory) ? cloudUser.referralHistory : [],
    credits: finalCredits,
    orders: [...grantedOrders.map(o => ({ order_id: o.order_id, amount: o.amount, currency: o.currency || "INR", credits: Number(o.credits), date: o.date })), ...(Array.isArray(cloudUser?.orders) ? cloudUser.orders : [])].slice(0, 30),
    updatedAt: Date.now()
  };

  const cleanPhone = normalizePhoneStrict(phone || cloudUser?.phone || "");
  if (cleanPhone) {
    userProfile.phone = cleanPhone;
    const phoneDigits = cleanPhone.replace(/\D+/g, "");
    await storeSet(`phone:${phoneDigits}`, normEmail);
  }

  await storeSet(`vuser:${normEmail}`, userProfile);
  await storeSet(`refcode:${myRefCode}`, normEmail);
  await indexAdminUser(userProfile);
  await appendAdminActivity({
    type: "login",
    email: normEmail,
    name: cleanName,
    detail: `Logged in via ${provider} (${cleanCountry})${cleanPhone ? " • " + cleanPhone : ""}`,
    creditsAfter: finalCredits
  });

  const sessionToken = signPayload({
    uid,
    email: normEmail,
    name: cleanName,
    provider,
    sid: activeSessionId,
    refCode: myRefCode,
    referredBy: validReferredBy,
    credits: finalCredits,
    ts: Date.now()
  });

  return {
    ok: true,
    welcomeBonusAwarded: welcomeBonus,
    pendingReferralCreditsAwarded: pendingRefCredits,
    user: {
      uid,
      email: normEmail,
      name: cleanName,
      picture: userProfile.picture,
      provider,
      country: cleanCountry,
      refCode: myRefCode,
      referredBy: validReferredBy,
      verified: true
    },
    credits: finalCredits,
    orders: userProfile.orders,
    referral: buildReferralSummary(userProfile),
    sessionToken
  };
}

// 0. Verified Auth Handler (/api/auth)
async function handleAuth(webReq, res, detectedCountry) {
  const body = await webReq.json().catch(() => ({}));
  const action = String(body.action || "");

  if (action === "config") {
    return sendJson(res, 200, {
      googleClientId: process.env.GOOGLE_CLIENT_ID || "",
      emailOtpEnabled: Boolean(process.env.RESEND_API_KEY || process.env.BREVO_API_KEY),
      detectedCountry: detectedCountry || "IN"
    });
  }

  if (action === "google") {
    const credential = String(body.credential || "").trim();
    if (!credential) return sendJson(res, 400, { error: "Google sign-in token is missing." });
    if (!process.env.GOOGLE_CLIENT_ID) return sendJson(res, 500, { error: "Google Sign-In is not configured on the server." });

    const verifyRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`);
    const gData = await verifyRes.json();
    if (!verifyRes.ok || gData.aud !== process.env.GOOGLE_CLIENT_ID || gData.email_verified !== "true") {
      return sendJson(res, 401, { error: "Unable to verify Google account. Please try again." });
    }

    try {
      const result = await finalizeVerifiedUser({
        email: gData.email,
        name: gData.name || gData.given_name,
        picture: gData.picture || "",
        provider: "google",
        country: body.country,
        localCredits: body.credits,
        bonusClaimed: body.bonusClaimed,
        incomingRefCode: body.referredBy,
        deviceFingerprint: body.deviceFingerprint
      });
      return sendJson(res, 200, result);
    } catch (e) {
      return sendJson(res, 400, { error: e.message });
    }
  }

  if (action === "send-otp") {
    const authMode = String(body.authMode || "login").toLowerCase(); // "login" | "signup"
    const rawIdentifier = String(body.identifier || body.email || "").trim();
    const normalizedPhone = normalizePhoneStrict(body.phone || (/^[\d+\s()-]{10,18}$/.test(rawIdentifier) ? rawIdentifier : ""));

    let email = "";
    let existingAccount = null;

    if (authMode === "signup") {
      const emailCheck = validateAllowedEmail(body.email || rawIdentifier);
      if (!emailCheck.ok) {
        return sendJson(res, 400, { error: emailCheck.error });
      }
      if (!normalizedPhone) {
        return sendJson(res, 400, { error: "Please enter a valid 10-digit mobile / phone number." });
      }
      email = emailCheck.email;
      existingAccount = await storeGet(`vuser:${email}`);
      const existingPhoneEmail = await storeGet(`phone:${normalizedPhone.replace(/\D+/g, "")}`);
      if (existingAccount || existingPhoneEmail) {
        return sendJson(res, 409, { error: "This email or phone number is already used. Please switch to Login." });
      }
    } else {
      // Login via Gmail/Email OR Phone number
      if (normalizedPhone && !String(body.email || rawIdentifier).includes("@")) {
        const linkedEmail = await storeGet(`phone:${normalizedPhone.replace(/\D+/g, "")}`);
        if (!linkedEmail) {
          return sendJson(res, 404, { error: "No account found for this phone number. Please Sign Up first." });
        }
        email = normalizeEmailStrict(linkedEmail);
        existingAccount = await storeGet(`vuser:${email}`);
      } else {
        const emailCheck = validateAllowedEmail(body.email || rawIdentifier);
        if (!emailCheck.ok) {
          return sendJson(res, 400, { error: "Please enter a registered Gmail/email or 10-digit phone number." });
        }
        email = emailCheck.email;
        existingAccount = await storeGet(`vuser:${email}`);
      }
      if (!existingAccount) {
        return sendJson(res, 404, { error: "No account found. Please Sign Up first." });
      }
    }

    const otpCode = String(crypto.randomInt(100000, 999999));
    const exp = Date.now() + 10 * 60 * 1000;
    const challengeToken = signPayload({
      type: "otp_challenge",
      authMode,
      email,
      phone: normalizedPhone || existingAccount?.phone || "",
      exp,
      otpHash: hashOtp(email, otpCode, exp)
    });

    await sendOtpEmail(email, otpCode, authMode === "signup" ? "create your new ToolsSphere seller account" : "log in to your ToolsSphere seller account");
    return sendJson(res, 200, {
      ok: true,
      challengeToken,
      maskedDestination: maskEmailAddress(email),
      message: `A 6-digit verification code has been sent to ${maskEmailAddress(email)}.`
    });
  }

  if (action === "verify-otp") {
    const otp = String(body.otp || "").trim();
    const name = String(body.name || "").trim();
    const challengeToken = String(body.challengeToken || "").trim();

    if (!/^\d{6}$/.test(otp)) return sendJson(res, 400, { error: "Please enter the 6-digit verification code." });

    const challenge = verifySignedToken(challengeToken);
    const email = normalizeEmailStrict(challenge?.email || body.email || "");
    const emailCheck = validateAllowedEmail(email);
    if (!emailCheck.ok) return sendJson(res, 400, { error: emailCheck.error });

    if (!challenge || challenge.type !== "otp_challenge" || challenge.email !== email) {
      return sendJson(res, 400, { error: "OTP session is invalid. Please request a new code." });
    }
    if (Date.now() > Number(challenge.exp)) {
      return sendJson(res, 400, { error: "Verification code expired. Please request a new code." });
    }
    if (hashOtp(email, otp, challenge.exp) !== challenge.otpHash) {
      return sendJson(res, 401, { error: "Incorrect verification code. Please check your inbox and try again." });
    }

    const authMode = String(challenge.authMode || body.authMode || "login").toLowerCase();
    const existingAccount = await storeGet(`vuser:${email}`);
    const resolvedPhone = normalizePhoneStrict(challenge.phone || body.phone || existingAccount?.phone || "");

    if (authMode === "signup") {
      const existingPhoneEmail = resolvedPhone ? await storeGet(`phone:${resolvedPhone.replace(/\D+/g, "")}`) : "";
      if (existingAccount || existingPhoneEmail) {
        return sendJson(res, 409, { error: "This email or phone number is already used. Please switch to Login." });
      }
      if (!resolvedPhone) {
        return sendJson(res, 400, { error: "Please enter a valid 10-digit phone number to complete Sign Up." });
      }
    } else if (!existingAccount) {
      return sendJson(res, 404, { error: "No account found. Please Sign Up first." });
    }

    try {
      const result = await finalizeVerifiedUser({
        email,
        phone: resolvedPhone,
        name: name || existingAccount?.name || "",
        picture: "",
        provider: "email_otp",
        country: body.country,
        localCredits: body.credits,
        bonusClaimed: body.bonusClaimed,
        incomingRefCode: body.referredBy,
        deviceFingerprint: body.deviceFingerprint
      });
      return sendJson(res, 200, result);
    } catch (e) {
      return sendJson(res, 400, { error: e.message });
    }
  }

  // Real-time multi-device credit & single-active-session sync
  if (action === "sync") {
    const session = verifySignedToken(String(body.sessionToken || ""));
    if (!session || !session.email) return sendJson(res, 401, { error: "Session verification failed." });

    const existing = await storeGet(`vuser:${session.email}`);

    // Enforce single active device session: if another browser logged in, invalidate this older session!
    if (existing && existing.activeSessionId && session.sid && existing.activeSessionId !== session.sid) {
      return sendJson(res, 401, {
        ok: false,
        sessionReplaced: true,
        error: "Your account was signed in on another browser/device. This session has been logged out for security."
      });
    }

    const pendingRefCredits = normCr(existing?.pendingReferralCredits);
    const mode = String(body.syncMode || "pull"); // "push" when credits were spent/added locally, "pull" on periodic refresh

    let authoritativeCredits = existing ? normCr(existing.credits) : normCr(body.credits);
    if (mode === "push" && body.credits !== undefined) {
      // Allow client push only when spending credits (client < server) or when no cloud profile existed yet; never overwrite a server-side top-up with an older stale balance
      const clientCr = normCr(body.credits);
      if (!existing || clientCr <= authoritativeCredits) {
        authoritativeCredits = clientCr;
      }
    }

    const totalCredits = normCr(authoritativeCredits + pendingRefCredits);
    // Orders are server-authoritative once a cloud profile exists. Adopting a longer client list used to
    // mark an order as "already credited" without ever adding its credits.
    const orders = existing
      ? (Array.isArray(existing.orders) ? existing.orders : [])
      : (Array.isArray(body.orders) ? body.orders.slice(0, 20) : []);

    const currentSid = existing?.activeSessionId || session.sid || generateDeviceSessionId();

    // Read-only refresh: nothing to persist, so skip the write. This removes the lost-update race where a
    // periodic/focus "pull" overwrote credits that verify-payment had just added.
    if (existing && mode !== "push" && pendingRefCredits === 0) {
      return sendJson(res, 200, {
        ok: true,
        credits: totalCredits,
        orders: existing.orders || [],
        pendingReferralCreditsAwarded: 0,
        referral: buildReferralSummary(existing),
        sessionToken: signPayload({
          uid: session.uid,
          email: session.email,
          name: session.name,
          provider: session.provider,
          sid: currentSid,
          refCode: existing.refCode || session.refCode || makeRefCode(session.email),
          referredBy: existing.referredBy || session.referredBy || "",
          credits: totalCredits,
          ts: Date.now()
        })
      });
    }

    const updated = {
      ...(existing || {}),
      uid: session.uid,
      email: session.email,
      name: session.name,
      provider: session.provider,
      activeSessionId: currentSid,
      country: body.country ? normalizeCountryCode(body.country) : (existing?.country || "IN"),
      refCode: existing?.refCode || session.refCode || makeRefCode(session.email),
      referredBy: existing?.referredBy || session.referredBy || "",
      verified: true,
      welcomeClaimed: true,
      pendingReferralCredits: 0,
      credits: totalCredits,
      orders,
      updatedAt: Date.now()
    };

    await storeSet(`vuser:${session.email}`, updated);
    await storeSet(`refcode:${updated.refCode}`, session.email);
    await indexAdminUser(updated);

    const newSessionToken = signPayload({
      uid: session.uid,
      email: session.email,
      name: session.name,
      provider: session.provider,
      sid: currentSid,
      refCode: updated.refCode,
      referredBy: updated.referredBy,
      credits: totalCredits,
      ts: Date.now()
    });
    return sendJson(res, 200, {
      ok: true,
      credits: totalCredits,
      orders: updated.orders,
      pendingReferralCreditsAwarded: pendingRefCredits,
      referral: buildReferralSummary(updated),
      sessionToken: newSessionToken
    });
  }

  // Step 1 of Sync Key Restore: Verify token signature & send 6-digit OTP to the account's registered email!
  if (action === "restore-request-otp") {
    const session = verifySignedToken(String(body.sessionToken || "").trim());
    if (!session || !session.email) {
      return sendJson(res, 400, { error: "Invalid or tampered Sync Key. Please paste a valid SPX2 token." });
    }
    const email = String(session.email).toLowerCase().trim();
    const otpCode = String(crypto.randomInt(100000, 999999));
    const exp = Date.now() + 10 * 60 * 1000;
    const challengeToken = signPayload({
      type: "restore_otp_challenge",
      email,
      exp,
      otpHash: hashOtp(email, otpCode, exp)
    });

    await sendOtpEmail(email, otpCode, "authorize restoring your ToolsSphere wallet on this browser");
    return sendJson(res, 200, {
      ok: true,
      challengeToken,
      maskedEmail: maskEmailAddress(email),
      message: `Security OTP sent to ${maskEmailAddress(email)}. Enter the 6-digit code to complete restore.`
    });
  }

  // Step 2 of Sync Key Restore: Verify OTP, load latest cloud credits, and rotate activeSessionId to log out old browser!
  if (action === "restore-verify-otp") {
    const rawSyncToken = String(body.sessionToken || "").trim();
    const otp = String(body.otp || "").trim();
    const challengeToken = String(body.challengeToken || "").trim();

    const session = verifySignedToken(rawSyncToken);
    if (!session || !session.email) {
      return sendJson(res, 400, { error: "Invalid Sync Key." });
    }
    if (!/^\d{6}$/.test(otp)) {
      return sendJson(res, 400, { error: "Please enter the 6-digit security code sent to your email." });
    }

    const email = String(session.email).toLowerCase().trim();
    const challenge = verifySignedToken(challengeToken);
    if (!challenge || challenge.type !== "restore_otp_challenge" || challenge.email !== email) {
      return sendJson(res, 400, { error: "Restore verification session is invalid. Please request a new code." });
    }
    if (Date.now() > Number(challenge.exp)) {
      return sendJson(res, 400, { error: "Verification code expired. Please request a new code." });
    }
    if (hashOtp(email, otp, challenge.exp) !== challenge.otpHash) {
      return sendJson(res, 401, { error: "Incorrect 6-digit code. Please check your inbox and try again." });
    }

    const cloudUser = await storeGet(`vuser:${email}`);
    const refCode = cloudUser?.refCode || session.refCode || makeRefCode(email);
    // Always use authoritative cloud balance (never inflate by summing old token + local balance)
    const authoritativeCredits = cloudUser
      ? normCr(cloudUser.credits)
      : normCr(session.credits);

    // Rotate activeSessionId so the previous browser is immediately logged out!
    const newSid = generateDeviceSessionId();
    const updatedUser = {
      ...(cloudUser || {}),
      uid: session.uid,
      email,
      name: cloudUser?.name || session.name || email.split("@")[0],
      picture: cloudUser?.picture || "",
      provider: cloudUser?.provider || session.provider || "verified",
      country: cloudUser?.country || "IN",
      refCode,
      referredBy: cloudUser?.referredBy || session.referredBy || "",
      verified: true,
      welcomeClaimed: true,
      activeSessionId: newSid,
      credits: authoritativeCredits,
      orders: cloudUser?.orders || [],
      updatedAt: Date.now()
    };

    await storeSet(`vuser:${email}`, updatedUser);
    await storeSet(`refcode:${refCode}`, email);

    const freshSessionToken = signPayload({
      uid: updatedUser.uid,
      email,
      name: updatedUser.name,
      provider: updatedUser.provider,
      sid: newSid,
      refCode,
      referredBy: updatedUser.referredBy,
      credits: authoritativeCredits,
      ts: Date.now()
    });

    return sendJson(res, 200, {
      ok: true,
      user: {
        uid: updatedUser.uid,
        email,
        name: updatedUser.name,
        picture: updatedUser.picture,
        provider: updatedUser.provider,
        country: updatedUser.country,
        refCode,
        referredBy: updatedUser.referredBy,
        verified: true
      },
      credits: authoritativeCredits,
      orders: updatedUser.orders,
      referral: buildReferralSummary(updatedUser),
      sessionToken: freshSessionToken
    });
  }

  if (action === "logout") {
    const rawTok = String(body.sessionToken || "").trim();
    const session = verifySignedToken(rawTok);
    const email = normalizeEmailStrict(session?.email || body.email || "");
    if (email) {
      const existing = await storeGet(`vuser:${email}`);
      if (existing) {
        existing.activeSessionId = "logged_out_" + Date.now().toString(36);
        existing.updatedAt = Date.now();
        await storeSet(`vuser:${email}`, existing);
        await indexAdminUser(existing);
      }
      await appendAdminActivity({
        type: "logout",
        email,
        name: existing?.name || session?.name || email.split("@")[0],
        detail: "User logged out",
        creditsAfter: existing ? normCr(existing.credits) : null
      });
    }
    return sendJson(res, 200, { ok: true, loggedOut: true });
  }

  if (action === "log-usage") {
    const rawTok = String(body.sessionToken || "").trim();
    const session = verifySignedToken(rawTok);
    const email = normalizeEmailStrict(session?.email || body.email || "guest");
    const toolName = String(body.tool || "Tool").trim().slice(0, 60);
    const crUsed = normCr(body.creditsUsed);
    const crLeft = body.creditsRemaining !== undefined ? normCr(body.creditsRemaining) : null;
    const extra = String(body.detail || "").trim().slice(0, 90);

    if (email && email !== "guest") {
      const existing = await storeGet(`vuser:${email}`);
      if (existing && crLeft !== null) {
        existing.credits = crLeft;
        existing.updatedAt = Date.now();
        await storeSet(`vuser:${email}`, existing);
        await indexAdminUser(existing);
      }
    }

    await appendAdminActivity({
      type: "tool",
      email: email || "guest",
      name: session?.name || "",
      detail: `${toolName}${extra ? " — " + extra : ""} (${crUsed > 0 ? crUsed + " CR" : "Free"})`,
      creditsDelta: crUsed > 0 ? -crUsed : 0,
      creditsAfter: crLeft
    });
    return sendJson(res, 200, { ok: true });
  }

  if (action === "admin-reconcile-orders") {
    const authCheck = verifyAdminSecret(webReq, body);
    if (!authCheck.ok) {
      return sendJson(res, authCheck.status, { error: authCheck.error });
    }
    if (!process.env.CASHFREE_APP_ID || !process.env.CASHFREE_SECRET_KEY) {
      return sendJson(res, 500, { error: "Cashfree credentials are not set on server." });
    }

    const createdList = (await storeGet("admin:created_orders")) || [];
    const existingOrders = (await storeGet("admin:orders_index")) || [];
    const existingIds = new Set((Array.isArray(existingOrders) ? existingOrders : []).map(o => o?.order_id));

    let reconciledCount = 0;
    for (const item of (Array.isArray(createdList) ? createdList.slice(0, 20) : [])) {
      const oid = String(item?.order_id || "").trim();
      if ((!oid.startsWith("TS_") && !oid.startsWith("SP_")) || existingIds.has(oid)) continue;

      try {
        const cfRes = await fetch(`${getCashfreeBaseUrl()}/orders/${encodeURIComponent(oid)}`, {
          method: "GET",
          headers: {
            "x-api-version": "2023-08-01",
            "x-client-id": process.env.CASHFREE_APP_ID,
            "x-client-secret": process.env.CASHFREE_SECRET_KEY
          }
        });
        const cfData = await cfRes.json().catch(() => ({}));
        if (cfRes.ok && cfData.order_status === "PAID") {
          const credits = parseInt(oid.split("_")[1], 10) || Number(item.credits) || 0;
          const meta = await storeGet(`order_meta_link:${oid}`);
          const buyerEmail = normalizeEmailStrict(meta?.customer_email || item.email || "");
          const buyerProfile = buyerEmail ? await storeGet(`vuser:${buyerEmail}`) : null;

          if (buyerProfile && credits > 0) {
            const prevOrders = Array.isArray(buyerProfile.orders) ? buyerProfile.orders : [];
            if (!prevOrders.some(o => o.order_id === oid)) {
              prevOrders.unshift({
                order_id: oid,
                amount: cfData.order_amount,
                currency: cfData.order_currency || "INR",
                credits,
                date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit" })
              });
              buyerProfile.orders = prevOrders.slice(0, 30);
              buyerProfile.credits = normCr((Number(buyerProfile.credits) || 0) + credits);
              buyerProfile.updatedAt = Date.now();
              await storeSet(`vuser:${buyerEmail}`, buyerProfile);
              await indexAdminUser(buyerProfile);
            }
          }

          await indexAdminOrder({
            order_id: oid,
            amount: cfData.order_amount,
            currency: cfData.order_currency || "INR",
            credits
          }, buyerEmail || "Guest / Unlinked", "", 0);

          await appendAdminActivity({
            type: "order",
            email: buyerEmail || "guest",
            name: buyerProfile?.name || "",
            detail: `Reconciled PAID Order ${oid} (${cfData.order_currency || "INR"} ${cfData.order_amount})`,
            creditsDelta: credits,
            creditsAfter: buyerProfile ? normCr(buyerProfile.credits) : null
          });
          reconciledCount++;
        }
      } catch (_) {}
    }

    return sendJson(res, 200, {
      ok: true,
      reconciledCount,
      message: reconciledCount > 0
        ? `Recovered & credited ${reconciledCount} paid order(s)!`
        : "Checked recent orders with Cashfree — no new uncredited paid orders found."
    });
  }

  if (action === "admin-stats") {
    const authCheck = verifyAdminSecret(webReq, body);
    if (!authCheck.ok) {
      return sendJson(res, authCheck.status, { error: authCheck.error });
    }

    const rawIndex = (await storeGet("admin:users_index")) || [];
    const ordersIndex = (await storeGet("admin:orders_index")) || [];
    const activityIndex = (await storeGet("admin:activity_index")) || [];

    // Hydrate freshest profile fields where available
    const users = [];
    for (const item of (Array.isArray(rawIndex) ? rawIndex.slice(0, 250) : [])) {
      if (!item || !item.email) continue;
      const fresh = await storeGet(`vuser:${item.email}`);
      const p = fresh || item;
      const pOrders = Array.isArray(p.orders) ? p.orders : [];
      const refUsers = Array.isArray(p.referredUsers) ? p.referredUsers : [];
      users.push({
        email: p.email,
        name: p.name || p.email.split("@")[0],
        provider: p.provider || "email_otp",
        country: p.country || "IN",
        credits: normCr(p.credits),
        ordersCount: pOrders.length,
        orders: pOrders.slice(0, 10),
        totalPaidInr: pOrders.reduce((s, o) => s + (Number(o.currency === "INR" ? o.amount : 0) || 0), 0),
        refCode: p.refCode || "",
        referredBy: p.referredBy || "",
        verifiedSignups: refUsers.length,
        shareCount: Math.max(0, Math.floor(Number(p.shareCount) || 0)),
        paidReferrals: Math.max(0, Math.floor(Number(p.paidReferrals) || 0)),
        totalReferralCreditsEarned: normCr(p.totalReferralCreditsEarned),
        collectedRewards: Array.isArray(p.collectedRewards) ? p.collectedRewards : [],
        referralHistory: Array.isArray(p.referralHistory) ? p.referralHistory.slice(0, 8) : [],
        updatedAt: p.updatedAt || item.updatedAt || 0
      });
    }

    const paidUsersCount = users.filter(u => u.ordersCount > 0).length;
    const unpaidUsersCount = users.length - paidUsersCount;
    const googleUsersCount = users.filter(u => u.provider === "google").length;
    const otpUsersCount = users.filter(u => u.provider === "email_otp").length;
    const referredUsersCount = users.filter(u => Boolean(u.referredBy)).length;
    const totalCreditsInCirculation = normCr(users.reduce((s, u) => s + (Number(u.credits) || 0), 0));
    const totalReferralCreditsEarned = normCr(users.reduce((s, u) => s + (Number(u.totalReferralCreditsEarned) || 0), 0));
    const totalPaidOrders = Array.isArray(ordersIndex) ? ordersIndex.length : 0;
    const totalRevenueInr = Array.isArray(ordersIndex)
      ? ordersIndex.reduce((s, o) => s + (Number((o.currency || "INR") === "INR" ? o.amount : 0) || 0), 0)
      : 0;

    return sendJson(res, 200, {
      ok: true,
      summary: {
        totalUsers: users.length,
        paidUsersCount,
        unpaidUsersCount,
        googleUsersCount,
        otpUsersCount,
        referredUsersCount,
        totalPaidOrders,
        totalRevenueInr,
        totalCreditsInCirculation,
        totalReferralCreditsEarned
      },
      users,
      orders: Array.isArray(ordersIndex) ? ordersIndex.slice(0, 150) : [],
      activities: Array.isArray(activityIndex) ? activityIndex.slice(0, 200) : []
    });
  }

  if (action === "admin-adjust-credits") {
    const authCheck = verifyAdminSecret(webReq, body);
    if (!authCheck.ok) {
      return sendJson(res, authCheck.status, { error: authCheck.error });
    }

    const targetEmail = String(body.email || "").trim().toLowerCase();
    const delta = Number(body.delta);
    const reason = String(body.reason || "Admin Support Adjustment").trim().slice(0, 120);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(targetEmail)) {
      return sendJson(res, 400, { error: "Please enter a valid user email address." });
    }
    if (!Number.isFinite(delta) || delta === 0 || Math.abs(delta) > 5000) {
      return sendJson(res, 400, { error: "Enter a valid non-zero credit adjustment between -5000 and +5000." });
    }

    const existing = await storeGet(`vuser:${targetEmail}`);
    if (!existing) {
      return sendJson(res, 404, { error: "No verified user account found for this email." });
    }

    const nextCredits = normCr((Number(existing.credits) || 0) + delta);
    existing.credits = nextCredits;
    existing.referralHistory = [
      {
        label: `${reason} (${delta > 0 ? "+" : ""}${delta} CR)`,
        credits: delta,
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit" })
      },
      ...(Array.isArray(existing.referralHistory) ? existing.referralHistory : [])
    ].slice(0, 20);
    existing.updatedAt = Date.now();

    await storeSet(`vuser:${targetEmail}`, existing);
    await indexAdminUser(existing);
    await appendAdminActivity({
      type: "credit_adjust",
      email: targetEmail,
      name: existing.name || "",
      detail: `${reason} (${delta > 0 ? "+" : ""}${delta} CR)`,
      creditsDelta: delta,
      creditsAfter: nextCredits
    });

    return sendJson(res, 200, {
      ok: true,
      email: targetEmail,
      credits: nextCredits,
      message: `Updated ${targetEmail} balance to ${nextCredits} credits.`
    });
  }

  return sendJson(res, 400, { error: "Unknown authentication action." });
}

// 0B. Referral & Achievements Handler (/api/referral)
async function handleReferral(webReq, res) {
  const body = await webReq.json().catch(() => ({}));
  const action = String(body.action || "");
  const session = verifySignedToken(String(body.sessionToken || ""));

  if (!session || !session.email) {
    return sendJson(res, 401, { error: "Please sign in with a verified account to access referrals and achievements." });
  }

  const email = session.email;
  const myRefCode = session.refCode || makeRefCode(email);
  let profile = await storeGet(`vuser:${email}`);
  if (!profile) {
    profile = {
      uid: session.uid,
      email,
      name: session.name,
      provider: session.provider,
      verified: true,
      welcomeClaimed: true,
      refCode: myRefCode,
      referredBy: session.referredBy || "",
      referralPurchaseRewarded: false,
      referredUsers: [],
      shareCount: 0,
      paidReferrals: 0,
      totalReferralCreditsEarned: 0,
      pendingReferralCredits: 0,
      collectedRewards: [],
      referralHistory: [],
      credits: Math.max(0, Math.floor(Number(session.credits) || 0)),
      orders: [],
      updatedAt: Date.now()
    };
  }

  const clientShares = Math.min(10, Math.max(0, Math.floor(Number(body.clientShareCount) || 0)));
  if (clientShares > (Number(profile.shareCount) || 0)) {
    profile.shareCount = clientShares;
  }

  if (action === "status") {
    const pending = Math.max(0, Math.floor(Number(profile.pendingReferralCredits) || 0));
    if (pending > 0) {
      profile.credits = (Number(profile.credits) || 0) + pending;
      profile.pendingReferralCredits = 0;
    }
    await storeSet(`vuser:${email}`, profile);
    return sendJson(res, 200, {
      ok: true,
      credits: profile.credits,
      pendingCredited: pending,
      referral: buildReferralSummary(profile)
    });
  }

  if (action === "record-share") {
    const current = Math.max(0, Math.floor(Number(profile.shareCount) || 0));
    profile.shareCount = Math.min(10, current + 1);
    profile.updatedAt = Date.now();
    await storeSet(`vuser:${email}`, profile);
    return sendJson(res, 200, { ok: true, referral: buildReferralSummary(profile) });
  }

  if (action === "collect") {
    const rewardId = String(body.rewardId || "");
    const rule = REWARD_MILESTONES[rewardId];
    if (!rule) return sendJson(res, 400, { error: "Invalid reward selected." });

    const collected = Array.isArray(profile.collectedRewards) ? profile.collectedRewards : [];
    if (collected.includes(rewardId)) {
      return sendJson(res, 400, { error: "This one-time reward has already been collected." });
    }

    const verifiedSignups = Array.isArray(profile.referredUsers) ? profile.referredUsers.length : 0;
    const shareCount = Math.max(0, Math.floor(Number(profile.shareCount) || 0));
    const currentProgress = rule.type === "shares" ? shareCount : verifiedSignups;

    if (currentProgress < rule.target) {
      return sendJson(res, 400, { error: `Milestone not reached yet (${currentProgress}/${rule.target}).` });
    }

    collected.push(rewardId);
    profile.collectedRewards = collected;
    profile.credits = (Number(profile.credits) || 0) + rule.credits;
    profile.totalReferralCreditsEarned = (Number(profile.totalReferralCreditsEarned) || 0) + rule.credits;
    profile.referralHistory = [
      {
        label: rule.title,
        credits: rule.credits,
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit" })
      },
      ...(Array.isArray(profile.referralHistory) ? profile.referralHistory : [])
    ].slice(0, 15);
    profile.updatedAt = Date.now();

    await storeSet(`vuser:${email}`, profile);

    const newSessionToken = signPayload({
      uid: profile.uid,
      email: profile.email,
      name: profile.name,
      provider: profile.provider,
      refCode: profile.refCode,
      referredBy: profile.referredBy || "",
      credits: profile.credits,
      ts: Date.now()
    });

    return sendJson(res, 200, {
      ok: true,
      awarded: rule.credits,
      credits: profile.credits,
      referral: buildReferralSummary(profile),
      sessionToken: newSessionToken
    });
  }

  return sendJson(res, 400, { error: "Unknown referral action." });
}

// 1. Cashfree Create Order (India INR + International Currencies with +30% Markup)
async function callCashfreeCreateOrder({ orderId, amount, currency, customerId, customerPhone, customerEmail, returnUrl, note }) {
  const cfRes = await fetch(`${getCashfreeBaseUrl()}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-version": "2023-08-01",
      "x-client-id": process.env.CASHFREE_APP_ID,
      "x-client-secret": process.env.CASHFREE_SECRET_KEY
    },
    body: JSON.stringify({
      order_id: orderId,
      order_amount: Number(amount),
      order_currency: currency,
      customer_details: {
        customer_id: customerId,
        customer_phone: customerPhone,
        customer_email: customerEmail
      },
      order_meta: { return_url: returnUrl },
      order_note: note
    })
  });
  const cfData = await cfRes.json().catch(() => ({}));
  return { ok: cfRes.ok && Boolean(cfData.payment_session_id), status: cfRes.status, data: cfData };
}

async function handleCreateOrder(webReq, res, detectedCountry) {
  const body = await webReq.json().catch(() => ({}));
  const packId = String(body.pack_id || "plan_39");

  if (!process.env.CASHFREE_APP_ID || !process.env.CASHFREE_SECRET_KEY) {
    return sendJson(res, 500, { error: "Payment gateway credentials are not configured on the server." });
  }

  const customerId = String(body.customer_id || "ts_guest_" + Date.now()).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 45);
  const returnBase = body.return_url || "https://toolsphere.online/pricing.html";
  const returnUrl = `${returnBase}${returnBase.includes("?") ? "&" : "?"}order_id={order_id}`;
  const cleanEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(body.customer_email || "")) ? String(body.customer_email) : "user@toolsphere.online";
  const phone = /^[6-9]\d{9}$/.test(String(body.customer_phone || "")) ? String(body.customer_phone) : "9999999999";

  // 1. Custom Top-Up: ₹5 to ₹5,000 + 2% Cashfree Platform Fee (No Expiry, Pay As You Go)
  if (packId === "custom_pack" || body.custom_amount != null) {
    const rawAmt = Number(body.custom_amount);
    if (!Number.isFinite(rawAmt) || rawAmt < 5 || rawAmt > 5000) {
      return sendJson(res, 400, { error: "Custom amount must be between ₹5 and ₹5,000." });
    }
    const baseInr = Math.round(rawAmt * 100) / 100;
    const customCredits = Math.max(5, Math.floor(baseInr * 1.15));
    const platformFeeInr = Math.round(baseInr * 0.02 * 100) / 100;
    const finalPayableInr = Math.round((baseInr + platformFeeInr) * 100) / 100;
    const orderId = `TS_${customCredits}_C_${Date.now()}_${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

    const result = await callCashfreeCreateOrder({
      orderId,
      amount: finalPayableInr,
      currency: "INR",
      customerId,
      customerPhone: phone,
      customerEmail: cleanEmail,
      returnUrl,
      note: `ToolsSphere Custom Top-Up (${customCredits} CR, No Expiry + 2% Fee)`
    });

    if (!result.ok) {
      return sendJson(res, 502, { error: result.data?.message || "Unable to create custom payment order." });
    }

    await storeSet(`order_meta_link:${orderId}`, {
      orderId,
      customer_email: cleanEmail !== "user@toolsphere.online" ? cleanEmail : "",
      credits: customCredits,
      baseInr,
      platformFeeInr,
      finalPayableInr,
      noExpiry: true,
      country: "IN",
      at: Date.now()
    });

    const recentCreated = (await storeGet("admin:created_orders")) || [];
    await storeSet("admin:created_orders", [
      {
        order_id: orderId,
        email: cleanEmail !== "user@toolsphere.online" ? cleanEmail : "",
        credits: customCredits,
        amount: finalPayableInr,
        currency: "INR",
        at: Date.now()
      },
      ...(Array.isArray(recentCreated) ? recentCreated : [])
    ].slice(0, 40));

    return sendJson(res, 200, {
      order_id: orderId,
      payment_session_id: result.data.payment_session_id,
      amount: finalPayableInr,
      base_amount: baseInr,
      platform_fee: platformFeeInr,
      currency: "INR",
      credits: customCredits,
      no_expiry: true,
      country: "IN"
    });
  }

  // 2. Fixed Plans: ₹39 (45 CR), ₹79 (100 CR), ₹139 (180 CR), ₹299 (450 CR) + 2% Cashfree Platform Fee (No Expiry)
  const pack = PACKS[packId];
  if (!pack) return sendJson(res, 400, { error: "Invalid credit pack selected." });

  const baseInr = pack.amount;
  const platformFeeInr = Math.round(baseInr * 0.02 * 100) / 100;
  const finalPayableInr = Math.round((baseInr + platformFeeInr) * 100) / 100;
  const orderId = `TS_${pack.credits}_${Date.now()}_${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

  const result = await callCashfreeCreateOrder({
    orderId,
    amount: finalPayableInr,
    currency: "INR",
    customerId,
    customerPhone: phone,
    customerEmail: cleanEmail,
    returnUrl,
    note: `${pack.label} (No Expiry + 2% Platform Fee)`
  });

  if (!result.ok) {
    return sendJson(res, 502, { error: result.data?.message || "Unable to create payment order." });
  }

  await storeSet(`order_meta_link:${orderId}`, {
    orderId: result.data.order_id,
    customer_email: cleanEmail !== "user@toolsphere.online" ? cleanEmail : "",
    credits: pack.credits,
    baseInr,
    platformFeeInr,
    finalPayableInr,
    noExpiry: true,
    country: "IN",
    at: Date.now()
  });

  const recentCreated = (await storeGet("admin:created_orders")) || [];
  await storeSet("admin:created_orders", [
    {
      order_id: result.data.order_id,
      email: cleanEmail !== "user@toolsphere.online" ? cleanEmail : "",
      credits: pack.credits,
      amount: finalPayableInr,
      currency: "INR",
      at: Date.now()
    },
    ...(Array.isArray(recentCreated) ? recentCreated : [])
  ].slice(0, 40));

  return sendJson(res, 200, {
    order_id: result.data.order_id,
    payment_session_id: result.data.payment_session_id,
    amount: finalPayableInr,
    base_amount: baseInr,
    platform_fee: platformFeeInr,
    currency: "INR",
    credits: pack.credits,
    no_expiry: true,
    country: "IN"
  });
}

// 2. Cashfree Verify Payment + Instant First-Purchase Referral Commission (5 Packs)
async function handleVerifyPayment(webReq, res) {
  const body = await webReq.json().catch(() => ({}));
  const orderId = String(body.order_id || "").trim();
  if (!orderId.startsWith("TS_") && !orderId.startsWith("SP_")) return sendJson(res, 400, { error: "Invalid Order ID." });

  const cfRes = await fetch(`${getCashfreeBaseUrl()}/orders/${encodeURIComponent(orderId)}`, {
    method: "GET",
    headers: {
      "x-api-version": "2023-08-01",
      "x-client-id": process.env.CASHFREE_APP_ID,
      "x-client-secret": process.env.CASHFREE_SECRET_KEY
    }
  });

  const cfData = await cfRes.json().catch(() => ({}));
  if (!cfRes.ok) {
    return sendJson(res, 502, {
      error: cfData.message || "Unable to verify payment order with Cashfree.",
      order_id: orderId
    });
  }

  const parts = orderId.split("_");
  const credits = parseInt(parts[1], 10) || 0;
  let orderStatus = String(cfData.order_status || "").toUpperCase();
  let paid = orderStatus === "PAID";

  // Sometimes Cashfree order_status lags a moment right after payment; check /orders/{id}/payments too!
  if (!paid) {
    try {
      const payRes = await fetch(`${getCashfreeBaseUrl()}/orders/${encodeURIComponent(orderId)}/payments`, {
        method: "GET",
        headers: {
          "x-api-version": "2023-08-01",
          "x-client-id": process.env.CASHFREE_APP_ID,
          "x-client-secret": process.env.CASHFREE_SECRET_KEY
        }
      });
      const payList = await payRes.json().catch(() => []);
      if (Array.isArray(payList) && payList.some(p => String(p?.payment_status || "").toUpperCase() === "SUCCESS")) {
        paid = true;
        orderStatus = "PAID";
      }
    } catch (_) {}
  }

  let referralRewardAwarded = 0;

  // Resolve buyer email & profile in outer function scope so it NEVER throws ReferenceError!
  const orderMeta = await storeGet(`order_meta_link:${orderId}`);
  const metaEmail = normalizeEmailStrict(orderMeta?.customer_email || "");
  const cfCustEmail = normalizeEmailStrict(cfData?.customer_details?.customer_email || "");
  const session = verifySignedToken(String(body.sessionToken || ""));
  const bodyBuyerEmail = normalizeEmailStrict(body.customer_email || "");
  const candidateEmail =
    session?.email ||
    (bodyBuyerEmail && bodyBuyerEmail !== "seller@toolsphere.online" ? bodyBuyerEmail : "") ||
    (metaEmail && metaEmail !== "seller@toolsphere.online" ? metaEmail : "") ||
    (cfCustEmail && cfCustEmail !== "seller@toolsphere.online" ? cfCustEmail : "");
  const buyerEmail = normalizeEmailStrict(candidateEmail);
  let buyerProfile = buyerEmail ? await storeGet(`vuser:${buyerEmail}`) : null;
  const refCode = String(buyerProfile?.referredBy || session?.referredBy || body.referredBy || "").trim().toUpperCase();

  if (paid && credits > 0) {
    const sessionMatches = Boolean(session && session.email && session.email === buyerEmail);
    const grant = await creditPaidOrder({
      orderId,
      credits,
      amount: cfData.order_amount,
      currency: cfData.order_currency || "INR",
      buyerEmail,
      fallbackBase: sessionMatches ? Math.min(Number(body.localCredits) || 0, 5000) : 0,
      name: session?.name || "",
      canCreate: sessionMatches
    });
    if (grant.profile) buyerProfile = grant.profile;

    if (grant.firstTime) {
      const commissionMap = { 30: 3, 95: 5, 215: 7, 460: 12, 830: 20, 25: 3, 90: 5, 210: 7 };
      const rewardCredits = commissionMap[credits] || 0;
      const buyerAlreadyRewarded = Boolean(buyerProfile?.referralPurchaseRewarded);

      if (rewardCredits > 0 && /^SP[A-F0-9]{6}$/.test(refCode) && !buyerAlreadyRewarded) {
        if (buyerProfile) {
          buyerProfile.referralPurchaseRewarded = true;
          await storeSet(`vuser:${buyerEmail}`, buyerProfile);
        }

        const referrerEmail = await storeGet(`refcode:${refCode}`);
        if (referrerEmail && referrerEmail !== buyerEmail) {
          const referrerProfile = await storeGet(`vuser:${referrerEmail}`);
          if (referrerProfile) {
            referrerProfile.pendingReferralCredits = (Number(referrerProfile.pendingReferralCredits) || 0) + rewardCredits;
            referrerProfile.paidReferrals = (Number(referrerProfile.paidReferrals) || 0) + 1;
            referrerProfile.totalReferralCreditsEarned = (Number(referrerProfile.totalReferralCreditsEarned) || 0) + rewardCredits;
            referrerProfile.referralHistory = [
              {
                label: `Friend's First Pack Purchase (${credits} Credits Pack)`,
                credits: rewardCredits,
                date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit" })
              },
              ...(Array.isArray(referrerProfile.referralHistory) ? referrerProfile.referralHistory : [])
            ].slice(0, 15);
            referrerProfile.updatedAt = Date.now();
            await storeSet(`vuser:${referrerEmail}`, referrerProfile);
            referralRewardAwarded = rewardCredits;
          }
        }
      }

      await indexAdminOrder({
        order_id: orderId,
        amount: cfData.order_amount,
        currency: cfData.order_currency || "INR",
        credits
      }, buyerEmail || "Guest / Unlinked", refCode || "", referralRewardAwarded);

      await appendAdminActivity({
        type: "order",
        email: buyerEmail || "guest",
        name: buyerProfile?.name || "",
        detail: `Order ${orderId} PAID (${cfData.order_currency || "INR"} ${cfData.order_amount})`,
        creditsDelta: credits,
        creditsAfter: buyerProfile ? normCr(buyerProfile.credits) : null
      });
    }
  }

  return sendJson(res, 200, {
    paid,
    status: orderStatus,
    order_id: orderId,
    amount: cfData.order_amount,
    currency: cfData.order_currency || "INR",
    credits: paid ? credits : 0,
    buyerEmail: buyerEmail || "",
    totalCredits: buyerProfile ? normCr(buyerProfile.credits) : null,
    orders: buyerProfile && Array.isArray(buyerProfile.orders) ? buyerProfile.orders : null,
    referralRewardAwarded
  });
}

// 3. Background Removal (ToolsSphere Models: SphereCut Lite, SphereCut Studio Pro, SphereCut Ultra RMBG-3)
function getBriaApiToken() {
  return String(process.env.BRIA_API_TOKEN || "4c85d5717c5049b1a1f7fdd4c00adbda").trim();
}

async function runBriaRmbg3(imageFile) {
  const apiToken = getBriaApiToken();
  if (!apiToken) return { status: 500, error: "SphereCut Ultra RMBG-3 is not configured on the server." };

  try {
    const imgBuf = Buffer.from(await imageFile.arrayBuffer());
    const base64Image = imgBuf.toString("base64");

    const briaRes = await fetchWithTimeout("https://engine.prod.bria-api.com/v2/image/edit/remove_background", {
      method: "POST",
      headers: {
        "api_token": apiToken,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        image: base64Image,
        model: "RMBG3"
      })
    }, 25000);

    const data = await briaRes.json().catch(() => ({}));
    if (!briaRes.ok) {
      return {
        status: briaRes.status,
        error: sanitizeGatewayError(data?.message || data?.error || "SphereCut Ultra cutout error", briaRes.status)
      };
    }

    const resultUrl = data?.result_url || data?.result?.image_url || data?.image_url;
    if (resultUrl) {
      const imgFetch = await fetchWithTimeout(resultUrl, {}, 12000);
      if (imgFetch.ok) {
        return { status: 200, buffer: Buffer.from(await imgFetch.arrayBuffer()) };
      }
    }

    if (data?.status_url) {
      for (let i = 0; i < 20; i++) {
        await new Promise((r) => setTimeout(r, 1000));
        const pollRes = await fetchWithTimeout(data.status_url, {
          headers: { "api_token": apiToken }
        }, 8000);
        const pollData = await pollRes.json().catch(() => ({}));
        const finalUrl = pollData?.result?.image_url || pollData?.result_url;
        if (finalUrl) {
          const imgFetch = await fetchWithTimeout(finalUrl, {}, 12000);
          if (imgFetch.ok) {
            return { status: 200, buffer: Buffer.from(await imgFetch.arrayBuffer()) };
          }
        }
        if (pollData?.status === "ERROR") break;
      }
    }

    return { status: 502, error: "SphereCut Ultra did not return an output image." };
  } catch (e) {
    return { status: 502, error: e.message || "SphereCut Ultra connection failed." };
  }
}

async function runPoofRotation(imageFile) {
  const keys = getPoofKeys();
  if (keys.length === 0) return { status: 500, error: "SphereCut Studio Pro keys are not configured on the server." };

  const shuffled = [...keys].sort(() => Math.random() - 0.5);
  let lastErr = "All Studio Pro accounts have reached their credit limit.";

  for (const apiKey of shuffled) {
    try {
      const outFd = new FormData();
      outFd.append("file", imageFile, imageFile.name || "photo.jpg");

      const poofRes = await fetch("https://api.poof.bg/v1/remove", {
        method: "POST",
        headers: { "x-api-key": apiKey },
        body: outFd
      });

      if (poofRes.ok) {
        const imgBuf = Buffer.from(await poofRes.arrayBuffer());
        return { status: 200, buffer: imgBuf };
      }

      if (poofRes.status === 401 || poofRes.status === 402 || poofRes.status === 403 || poofRes.status === 429) {
        continue;
      }

      const errText = await poofRes.text().catch(() => "");
      lastErr = "Studio Pro cutout error: " + errText.slice(0, 140);
    } catch (e) {
      lastErr = e.message || lastErr;
    }
  }

  return { status: 429, error: lastErr };
}

async function runRemoveBgRotation(imageFile) {
  const keys = getRemoveBgKeys();
  if (keys.length === 0) return { status: 429, error: "FREE_QUOTA_EXHAUSTED" };

  const shuffled = [...keys].sort(() => Math.random() - 0.5);

  for (const apiKey of shuffled) {
    try {
      const outFd = new FormData();
      outFd.append("image_file", imageFile, imageFile.name || "product.png");
      outFd.append("size", "auto");

      const bgRes = await fetch("https://api.remove.bg/v1.0/removebg", {
        method: "POST",
        headers: { "X-Api-Key": apiKey },
        body: outFd
      });

      if (bgRes.ok) {
        const imgBuf = Buffer.from(await bgRes.arrayBuffer());
        return { status: 200, buffer: imgBuf };
      }

      if (bgRes.status === 401 || bgRes.status === 402 || bgRes.status === 403 || bgRes.status === 429) {
        continue;
      }
    } catch (_) {
      continue;
    }
  }

  return { status: 429, error: "FREE_QUOTA_EXHAUSTED" };
}

async function handleRemoveBg(webReq, res) {
  const formData = await webReq.formData();
  const imageFile = formData.get("image_file");
  const mode = String(formData.get("mode") || "spherecut_lite").toLowerCase();
  if (!imageFile) return sendJson(res, 400, { error: "Image file is missing." });

  if (mode === "free" || mode === "spherecut_lite") {
    const freeResult = await runRemoveBgRotation(imageFile);
    if (freeResult.status === 200 && freeResult.buffer) {
      res.statusCode = 200;
      res.setHeader("Content-Type", "image/png");
      res.setHeader("X-ToolsSphere-Model", "SphereCut-Lite");
      res.setHeader("Cache-Control", "no-store");
      res.end(freeResult.buffer);
      return;
    }
    return sendJson(res, 429, { error: "FREE_QUOTA_EXHAUSTED" });
  }

  if (mode === "rmbg3" || mode === "spherecut_ultra") {
    const ultraResult = await runBriaRmbg3(imageFile);
    if (ultraResult.status === 200 && ultraResult.buffer) {
      res.statusCode = 200;
      res.setHeader("Content-Type", "image/png");
      res.setHeader("X-ToolsSphere-Model", "SphereCut-Ultra-RMBG3");
      res.setHeader("Cache-Control", "no-store");
      res.end(ultraResult.buffer);
      return;
    }
    return sendJson(res, ultraResult.status || 502, { error: ultraResult.error || "Unable to complete SphereCut Ultra cutout." });
  }

  const hdResult = await runPoofRotation(imageFile);
  if (hdResult.status === 200 && hdResult.buffer) {
    res.statusCode = 200;
    res.setHeader("Content-Type", "image/png");
    res.setHeader("X-ToolsSphere-Model", "SphereCut-Studio-Pro");
    res.setHeader("Cache-Control", "no-store");
    res.end(hdResult.buffer);
    return;
  }

  return sendJson(res, hdResult.status || 502, { error: hdResult.error || "Unable to complete Studio Pro cutout." });
}

// Helper: Generate Image via Studio AI Image Gateway (/v1/images/generations)
const FLUX_MODEL_CATALOG = {
  "flux-1-schnell": {
    id: "black-forest-labs/flux-1-schnell",
    name: "FLUX.1 Schnell",
    credits: 1,
    fallbacks: ["black-forest-labs/flux-1-schnell", "black-forest-labs/flux-1-dev"]
  },
  "flux-1-dev": {
    id: "black-forest-labs/flux-1-dev",
    name: "FLUX.1 Dev",
    credits: 2,
    fallbacks: ["black-forest-labs/flux-1-dev", "black-forest-labs/flux-2-dev"]
  },
  "flux-2-dev": {
    id: "black-forest-labs/flux-2-dev",
    name: "FLUX.2 Dev",
    credits: 2,
    fallbacks: ["black-forest-labs/flux-2-dev", "black-forest-labs/flux-1-dev"]
  },
  "flux-2-klein-4b": {
    id: "black-forest-labs/flux-2-klein-4b",
    name: "FLUX.2 Klein 4B",
    credits: 3,
    fallbacks: ["black-forest-labs/flux-2-klein-4b", "black-forest-labs/flux-2-dev"]
  },
  "flux-2-klein-9b": {
    id: "black-forest-labs/flux-2-klein-9b",
    name: "FLUX.2 Klein 9B",
    credits: 3,
    fallbacks: ["black-forest-labs/flux-2-klein-9b", "black-forest-labs/flux-2-dev"]
  },
  "flux-2-pro": {
    id: "black-forest-labs/flux-2-pro",
    name: "FLUX.2 Pro",
    credits: 3,
    fallbacks: ["black-forest-labs/flux-2-pro", "black-forest-labs/flux-2-klein-9b", "black-forest-labs/flux-1.1-pro"]
  },
  "flux-1.1-pro": {
    id: "black-forest-labs/flux-1.1-pro",
    name: "FLUX 1.1 Pro",
    credits: 5,
    fallbacks: ["black-forest-labs/flux-1.1-pro", "black-forest-labs/flux-2-pro"]
  },
  "flux-pro": {
    id: "black-forest-labs/flux-pro",
    name: "FLUX Pro",
    credits: 6,
    fallbacks: ["black-forest-labs/flux-pro", "black-forest-labs/flux-1.1-pro"]
  },
  "flux-2-max": {
    id: "black-forest-labs/flux-2-max",
    name: "FLUX.2 Max",
    credits: 8,
    fallbacks: ["black-forest-labs/flux-2-max", "black-forest-labs/flux-1.1-pro"]
  },
  // Backward compatibility aliases
  economy: {
    id: "black-forest-labs/flux-1-schnell",
    name: "FLUX.1 Schnell",
    credits: 1,
    fallbacks: ["black-forest-labs/flux-1-schnell", "black-forest-labs/flux-1-dev"]
  },
  standard: {
    id: "black-forest-labs/flux-2-dev",
    name: "FLUX.2 Dev",
    credits: 2,
    fallbacks: ["black-forest-labs/flux-2-dev", "black-forest-labs/flux-1-dev"]
  },
  premium: {
    id: "black-forest-labs/flux-2-pro",
    name: "FLUX.2 Pro",
    credits: 3,
    fallbacks: ["black-forest-labs/flux-2-pro", "black-forest-labs/flux-2-klein-9b", "black-forest-labs/flux-1.1-pro"]
  }
};

const ASPECT_RATIO_SIZES = {
  "1:1":  "1024x1024",
  "3:4":  "768x1024",
  "9:16": "768x1344",
  "16:9": "1344x768"
};

async function fetchWithTimeout(url, options = {}, timeoutMs = 28000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

function sanitizeGatewayError(rawMsg, status) {
  const cleaned = String(rawMsg || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/aicredits|neroai|nero|poof\.bg|poof|remove\.bg|genlook/gi, "Studio AI")
    .replace(/\s+/g, " ")
    .trim();
  if (status === 401 || status === 403) return "Image studio service authentication error. Please try again shortly.";
  if (status === 402) return "Image studio service capacity limit reached. Please try again shortly.";
  if (status === 429) return "High server traffic right now. Please wait a few seconds and try again.";
  return cleaned.slice(0, 180) || "Unable to generate image right now. Please try again.";
}

async function callFluxGatewayOnce(apiKey, modelId, prompt, sizeStr) {
  const apiRes = await fetchWithTimeout("https://api.aicredits.in/v1/images/generations", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: modelId,
      prompt,
      size: sizeStr,
      n: 1
    })
  }, 28000);

  const rawText = await apiRes.text();
  let data = {};
  try { data = JSON.parse(rawText); } catch (_) {}

  if (apiRes.ok) {
    const first = data?.data?.[0] || {};
    if (first.b64_json) {
      return {
        ok: true,
        image: `data:image/png;base64,${first.b64_json}`,
        modelUsed: modelId,
        sizeUsed: sizeStr,
        revisedPrompt: first.revised_prompt || ""
      };
    }
    if (first.url) {
      return {
        ok: true,
        image: first.url,
        modelUsed: modelId,
        sizeUsed: sizeStr,
        revisedPrompt: first.revised_prompt || ""
      };
    }
    return { ok: false, status: 502, error: "Studio engine returned an empty image payload." };
  }

  const rawErr = data?.error?.message || data?.message || rawText;
  return {
    ok: false,
    status: apiRes.status,
    rawError: String(rawErr || ""),
    error: sanitizeGatewayError(rawErr, apiRes.status)
  };
}

async function generateWithFluxGateway({ prompt, modelKey = "flux-2-dev", aspectRatio = "1:1" }) {
  const keys = getAiCreditsKeys();
  if (keys.length === 0) {
    throw new Error("Image generation service is not configured on the server yet.");
  }

  const cfg = FLUX_MODEL_CATALOG[modelKey] || FLUX_MODEL_CATALOG["flux-2-dev"];
  const primarySize = ASPECT_RATIO_SIZES[aspectRatio] || "1024x1024";
  let lastError = "Unable to generate image right now. Please try again.";

  for (const apiKey of keys) {
    for (const modelId of cfg.fallbacks) {
      let resObj = await callFluxGatewayOnce(apiKey, modelId, prompt, primarySize);

      if (!resObj.ok && primarySize !== "1024x1024" && /size|dimension|resolution|width|height|aspect/i.test(resObj.rawError)) {
        resObj = await callFluxGatewayOnce(apiKey, modelId, prompt, "1024x1024");
      }

      if (resObj.ok) {
        return { ...resObj, credits: cfg.credits, label: cfg.name };
      }

      lastError = resObj.error;

      if (resObj.status === 401 || resObj.status === 402 || resObj.status === 403 || resObj.status === 429) {
        break;
      }
    }
  }

  throw new Error(lastError);
}

// Recursively find any http/https URL inside a JSON response object
function extractFirstHttpUrl(val, depth = 0) {
  if (!val || depth > 5) return "";
  if (typeof val === "string") {
    const trimmed = val.trim();
    if (/^https?:\/\/\S+/i.test(trimmed)) return trimmed;
    return "";
  }
  if (Array.isArray(val)) {
    for (const item of val) {
      const found = extractFirstHttpUrl(item, depth + 1);
      if (found) return found;
    }
    return "";
  }
  if (typeof val === "object") {
    for (const k of Object.keys(val)) {
      const found = extractFirstHttpUrl(val[k], depth + 1);
      if (found) return found;
    }
  }
  return "";
}

// 4. AI Custom & Premium Product Background Generator (3 Credits)
async function handleStudioScene(webReq, res) {
  const formData = await webReq.formData();
  const scene = String(formData.get("scene") || "marble-luxury");
  const customPrompt = String(formData.get("custom_prompt") || "").trim().slice(0, 600);

  const scenePrompts = {
    "marble-luxury": "Commercial product photography studio backdrop, empty centered white Carrara marble pedestal podium in the lower center foreground, soft warm cream plaster studio wall behind with gentle natural window sunlight and diagonal botanical leaf shadow, clean uncluttered top surface of podium ready for product placement, ultra realistic 8k commercial studio lighting, no objects on pedestal.",
    "royal-dark": "Luxury dark moody commercial studio backdrop, empty centered matte charcoal dark slate cylindrical podium in the lower center foreground, dramatic warm golden rim spotlight beam from above against a deep textured charcoal studio background, subtle floor reflection, clean uncluttered top surface of podium, ultra realistic 8k studio photography, no objects on pedestal.",
    "warm-studio": "Aesthetic sunlit minimalist studio backdrop, empty centered warm beige travertine stone block podium in the lower center foreground, soft golden hour sunlight rays and gentle palm shadow on a warm sand-toned wall behind, clean uncluttered top surface of podium, ultra realistic 8k commercial product photography background, no objects on podium."
  };

  const finalPrompt = customPrompt.length >= 3
    ? `Commercial e-commerce product photography background scene: ${customPrompt}. Clean uncluttered centered foreground surface or pedestal ready for placing a product cutout, realistic soft studio lighting, natural depth of field, 8k ultra sharp commercial photography, no random products or text in center.`
    : (scenePrompts[scene] || scenePrompts["marble-luxury"]);

  const result = await generateWithFluxGateway({
    prompt: finalPrompt,
    modelKey: "flux-2-pro",
    aspectRatio: "1:1"
  });

  let outImage = result.image;
  if (outImage && /^https?:\/\//i.test(outImage)) {
    try {
      const imgFetch = await fetchWithTimeout(outImage, {}, 6000);
      if (imgFetch.ok) {
        const cType = imgFetch.headers.get("Content-Type") || "image/png";
        const outBuf = Buffer.from(await imgFetch.arrayBuffer());
        outImage = `data:${cType};base64,${outBuf.toString("base64")}`;
      }
    } catch (_) {}
  }

  return sendJson(res, 200, {
    image: outImage,
    mode: "backdrop",
    model: result.label
  });
}

function detectImageMimeFromBuffer(buf) {
  if (!buf || buf.length < 12) return "image/jpeg";
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4E && buf[3] === 0x47) return "image/png";
  if (buf[0] === 0xFF && buf[1] === 0xD8 && buf[2] === 0xFF) return "image/jpeg";
  if (buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 &&
      buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50) return "image/webp";
  return "image/jpeg";
}

// Verify that an uploaded public URL actually serves real image bytes (not HTML/403/block page)
async function verifyPublicImageUrl(url) {
  if (!url || !/^https:\/\/\S+/i.test(url)) return false;
  try {
    const res = await fetchWithTimeout(url, {
      method: "GET",
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; StudioImageFetcher/1.0)",
        "Accept": "image/*,*/*;q=0.8"
      }
    }, 6000);
    if (!res.ok) return false;
    const cType = String(res.headers.get("Content-Type") || "").toLowerCase();
    if (cType.includes("text/html") || cType.includes("application/json")) return false;
    const ab = await res.arrayBuffer();
    const checkBuf = Buffer.from(ab);
    if (checkBuf.length < 100) return false;
    // Check magic bytes for PNG / JPEG / WEBP
    const isPng = checkBuf[0] === 0x89 && checkBuf[1] === 0x50 && checkBuf[2] === 0x4E && checkBuf[3] === 0x47;
    const isJpg = checkBuf[0] === 0xFF && checkBuf[1] === 0xD8 && checkBuf[2] === 0xFF;
    const isWebp = checkBuf[0] === 0x52 && checkBuf[1] === 0x49 && checkBuf[2] === 0x46 && checkBuf[3] === 0x46;
    return isPng || isJpg || isWebp;
  } catch (_) {
    return false;
  }
}

// Upload image buffer to a verified direct-image HTTPS URL
async function uploadTempPublicImage(buf, mime) {
  const ext = mime === "image/png" ? "png" : (mime === "image/webp" ? "webp" : "jpg");
  const filename = `sellpix_${Date.now()}_${crypto.randomBytes(3).toString("hex")}.${ext}`;

  // 1. Try uguu.se temporary direct-file host (returns clean direct https://a.uguu.se/xxxx.jpg URL)
  try {
    const fd = new FormData();
    fd.append("files[]", new Blob([buf], { type: mime }), filename);
    const ugRes = await fetchWithTimeout("https://uguu.se/upload", {
      method: "POST",
      headers: { "User-Agent": "Mozilla/5.0 ToolsSphereStudio/1.0" },
      body: fd
    }, 9000);
    if (ugRes.ok) {
      const ugData = await ugRes.json().catch(() => ({}));
      const link = String(ugData?.files?.[0]?.url || "").trim();
      if (await verifyPublicImageUrl(link)) {
        return link;
      }
    }
  } catch (_) {}

  // 2. Try Catbox Litterbox (1-hour direct link)
  try {
    const fd = new FormData();
    fd.append("reqtype", "fileupload");
    fd.append("time", "1h");
    fd.append("fileToUpload", new Blob([buf], { type: mime }), filename);
    const cbRes = await fetchWithTimeout("https://litterbox.catbox.moe/resources/internals/api.php", {
      method: "POST",
      headers: { "User-Agent": "Mozilla/5.0 ToolsSphereStudio/1.0" },
      body: fd
    }, 9000);
    if (cbRes.ok) {
      const link = (await cbRes.text()).trim();
      if (await verifyPublicImageUrl(link)) {
        return link;
      }
    }
  } catch (_) {}

  // 3. Try tmpfiles.org direct /dl/ link
  try {
    const fd = new FormData();
    fd.append("file", new Blob([buf], { type: mime }), filename);
    const tfRes = await fetchWithTimeout("https://tmpfiles.org/api/v1/upload", {
      method: "POST",
      headers: { "User-Agent": "Mozilla/5.0 ToolsSphereStudio/1.0" },
      body: fd
    }, 9000);
    if (tfRes.ok) {
      const tfData = await tfRes.json().catch(() => ({}));
      const rawUrl = String(tfData?.data?.url || "").trim();
      if (/^https?:\/\/tmpfiles\.org\//i.test(rawUrl)) {
        const directLink = rawUrl.replace(/^http:\/\//i, "https://").replace("https://tmpfiles.org/", "https://tmpfiles.org/dl/");
        if (await verifyPublicImageUrl(directLink)) {
          return directLink;
        }
      }
    }
  } catch (_) {}

  // 4. Try 0x0.st
  try {
    const fd = new FormData();
    fd.append("file", new Blob([buf], { type: mime }), filename);
    const zxRes = await fetchWithTimeout("https://0x0.st", {
      method: "POST",
      headers: { "User-Agent": "Mozilla/5.0 ToolsSphereStudio/1.0" },
      body: fd
    }, 9000);
    if (zxRes.ok) {
      const link = (await zxRes.text()).trim();
      if (await verifyPublicImageUrl(link)) {
        return link;
      }
    }
  } catch (_) {}

  return "";
}

// 4B. Studio AI Image Enhancer & 4K Upscaler (2 Credits)
async function handleEnhanceImage(webReq, res, publicOrigin) {
  const keys = getNeroKeys();
  if (keys.length === 0) {
    return sendJson(res, 500, { error: "Studio 4K Enhancer service is not configured on the server yet." });
  }

  let buf = null;
  let mode = "upscale_2x";
  let detectedMime = "image/jpeg";

  if (typeof webReq.json === "function" && !webReq._isMultipart) {
    const body = await webReq.json().catch(() => ({}));
    mode = String(body.enhance_mode || "upscale_2x").toLowerCase();
    const dataUrl = String(body.image_data_url || "").trim();
    const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([\s\S]+)$/);
    if (!match) {
      return sendJson(res, 400, { error: "Please upload a valid JPG, PNG, or WEBP image." });
    }
    buf = Buffer.from(match[2], "base64");
    detectedMime = detectImageMimeFromBuffer(buf);
  } else {
    const formData = await webReq.formData();
    const imageFile = formData.get("image_file");
    mode = String(formData.get("enhance_mode") || "upscale_2x").toLowerCase();
    if (!imageFile) {
      return sendJson(res, 400, { error: "Please upload an image to enhance." });
    }
    buf = Buffer.from(await imageFile.arrayBuffer());
    detectedMime = detectImageMimeFromBuffer(buf);
  }

  if (!buf || buf.length < 100) {
    return sendJson(res, 400, { error: "Uploaded image appears empty. Please select a valid photo." });
  }

  const ext = detectedMime === "image/png" ? "png" : (detectedMime === "image/webp" ? "webp" : "jpg");
  let publicFileUrl = await uploadTempPublicImage(buf, detectedMime);

  if (!publicFileUrl) {
    const b64 = buf.toString("base64");
    const imgToken = `enh_${Date.now()}_${crypto.randomBytes(6).toString("hex")}`;
    await storeSet(`tmp_img:${imgToken}`, { b64, mime: detectedMime, ts: Date.now() });
    const cleanOrigin = /^https?:\/\//i.test(publicOrigin) && !publicOrigin.includes("localhost") ? publicOrigin : "https://toolsphere.online";
    publicFileUrl = `${cleanOrigin}/api/index?img=${encodeURIComponent(imgToken)}.${ext}`;
  }

  const taskCandidates = mode === "upscale_4x"
    ? [
        { type: "ImageUpscaler:Standard", body: { image: publicFileUrl, upscale: 4 } },
        { type: "ImageUpscaler:Photograph", body: { image: publicFileUrl, upscale: 4 } }
      ]
    : mode === "sharpen"
      ? [
          { type: "ImageUpscaler:Photograph", body: { image: publicFileUrl, upscale: 2 } },
          { type: "ImageUpscaler:Professional", body: { image: publicFileUrl, upscale: 2 } },
          { type: "ImageUpscaler:Standard", body: { image: publicFileUrl, upscale: 2 } }
        ]
      : [
          { type: "ImageUpscaler:Standard", body: { image: publicFileUrl, upscale: 2 } },
          { type: "ImageUpscaler:Photograph", body: { image: publicFileUrl, upscale: 2 } }
        ];

  let lastError = "Studio AI image enhancement failed. Please try again.";

  for (let i = 0; i < keys.length; i++) {
    const apiKey = keys[i];
    let keyAuthFailed = false;

    for (const payload of taskCandidates) {
      if (keyAuthFailed) break;
      try {
        const createRes = await fetchWithTimeout("https://api.nero.com/biz/api/task", {
          method: "POST",
          headers: {
            "x-neroai-api-key": apiKey,
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        }, 15000);

        const createData = await createRes.json().catch(() => ({}));
        const rawMsg = String(createData?.msg || createData?.message || createData?.error || "");

        if (!createRes.ok || (createData?.code && Number(createData.code) !== 0 && Number(createData.code) !== 200)) {
          lastError = sanitizeGatewayError(rawMsg, createRes.status);
          if (createRes.status === 401 || createRes.status === 402 || createRes.status === 403 || createRes.status === 429) {
            keyAuthFailed = true;
            break;
          }
          continue;
        }

        const taskId = createData?.data?.task_id || createData?.task_id;
        if (!taskId) {
          lastError = sanitizeGatewayError(rawMsg || "Unable to start Studio 4K enhancement task.", 502);
          continue;
        }

        for (let attempt = 0; attempt < 30; attempt++) {
          await new Promise(r => setTimeout(r, 1100));
          const pollRes = await fetchWithTimeout(`https://api.nero.com/biz/api/task?task_id=${encodeURIComponent(taskId)}`, {
            method: "GET",
            headers: { "x-neroai-api-key": apiKey }
          }, 10000);
          if (!pollRes.ok) continue;

          const pollData = await pollRes.json().catch(() => ({}));
          const d = pollData?.data || pollData;
          const status = String(d?.status || pollData?.status || "").toLowerCase();

          if (status === "done" || status === "completed" || status === "success" || status === "succeeded") {
            const outUrl =
              d?.result?.output ||
              d?.output ||
              d?.result_url ||
              d?.image_url ||
              extractFirstHttpUrl(d);

            if (outUrl) {
              try {
                const imgFetch = await fetchWithTimeout(outUrl, {}, 8000);
                if (imgFetch.ok) {
                  const cType = imgFetch.headers.get("Content-Type") || "image/png";
                  const outBuf = Buffer.from(await imgFetch.arrayBuffer());
                  return sendJson(res, 200, {
                    ok: true,
                    image: `data:${cType};base64,${outBuf.toString("base64")}`,
                    mode
                  });
                }
              } catch (_) {}

              return sendJson(res, 200, {
                ok: true,
                image: outUrl,
                mode
              });
            }
            lastError = "Enhancement completed without returning an output image.";
            break;
          }

          if (status === "failed" || status === "error" || status === "cancelled") {
            lastError = sanitizeGatewayError(d?.msg || d?.message || d?.error, 502);
            break;
          }
        }
      } catch (e) {
        lastError = sanitizeGatewayError(e.message, 502);
      }
    }
  }

  return sendJson(res, 502, { error: lastError });
}

// 5. AI Image Generator Endpoint (9 FLUX Models with Per-Model Credit Pricing)
async function handleGenerateImage(webReq, res) {
  const body = await webReq.json().catch(() => ({}));
  const prompt = String(body.prompt || "").trim().slice(0, 2000);
  const modelKey = String(body.model || body.tier || "flux-2-dev").toLowerCase();
  const aspectRatio = String(body.aspect_ratio || "1:1");

  if (!prompt || prompt.length < 3) {
    return sendJson(res, 400, { error: "Please enter a clear prompt describing the image you want to generate." });
  }

  const cfg = FLUX_MODEL_CATALOG[modelKey];
  if (!cfg) {
    return sendJson(res, 400, { error: "Invalid FLUX model selected." });
  }

  if (!ASPECT_RATIO_SIZES[aspectRatio]) {
    return sendJson(res, 400, { error: "Invalid aspect ratio selected." });
  }

  const result = await generateWithFluxGateway({
    prompt,
    modelKey,
    aspectRatio
  });

  return sendJson(res, 200, {
    ok: true,
    image: result.image,
    model: result.label,
    creditsCharged: cfg.credits,
    size: result.sizeUsed,
    revisedPrompt: result.revisedPrompt
  });
}

// 6. AI Mannequin & Virtual Try-On Studio (Coming Soon)
async function handleGenerateMannequin(webReq, res) {
  return sendJson(res, 503, {
    error: "AI Mannequin & Virtual Try-On Studio is currently undergoing a major v2 upgrade and will be live soon."
  });
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// 7. Contact Form Handler -> Delivers inquiries directly to sellpixnew@gmail.com
async function handleContact(webReq, res) {
  const body = await webReq.json().catch(() => ({}));
  const name = String(body.name || "").trim().slice(0, 80);
  const email = String(body.email || "").trim().toLowerCase().slice(0, 120);
  const topic = String(body.topic || "General Support").trim().slice(0, 80);
  const message = String(body.message || "").trim().slice(0, 2000);

  if (!name || !email || !message) {
    return sendJson(res, 400, { error: "Please fill in your name, email address, and message." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return sendJson(res, 400, { error: "Please enter a valid email address." });
  }

  const supportInbox = process.env.SUPPORT_EMAIL || "sellpixnew@gmail.com";
  const subject = `[ToolsSphere Contact] ${topic} — from ${name}`;
  const htmlBody = `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:22px;border:1px solid #e2e8f0;border-radius:14px;background:#ffffff;">
      <h2 style="color:#4f46e5;margin:0 0 12px;">New ToolsSphere Support Inquiry</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;color:#1e293b;">
        <tr><td style="padding:6px 0;font-weight:700;width:110px;">Name:</td><td>${escapeHtml(name)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:700;">Email:</td><td><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding:6px 0;font-weight:700;">Topic:</td><td>${escapeHtml(topic)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:700;">Time (UTC):</td><td>${new Date().toISOString()}</td></tr>
      </table>
      <div style="margin-top:14px;padding:14px;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0;white-space:pre-wrap;font-size:14px;color:#0f172a;">${escapeHtml(message)}</div>
    </div>
  `;

  let delivered = false;
  let deliveryMethod = "logged";

  // 1. Try Resend API if configured
  if (!delivered && process.env.RESEND_API_KEY) {
    try {
      const fromAddr = process.env.OTP_FROM_EMAIL || "ToolsSphere Contact <onboarding@resend.dev>";
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: fromAddr,
          to: [supportInbox],
          reply_to: email,
          subject,
          html: htmlBody
        })
      });
      if (r.ok) {
        delivered = true;
        deliveryMethod = "resend";
      }
    } catch (_) {}
  }

  // 2. Try Brevo API if configured
  if (!delivered && process.env.BREVO_API_KEY) {
    try {
      const senderEmail = process.env.OTP_FROM_EMAIL || supportInbox;
      const r = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          sender: { name: "ToolsSphere Website", email: senderEmail },
          to: [{ email: supportInbox, name: "ToolsSphere Support" }],
          replyTo: { email, name },
          subject,
          htmlContent: htmlBody
        })
      });
      if (r.ok) {
        delivered = true;
        deliveryMethod = "brevo";
      }
    } catch (_) {}
  }

  // 3. Try Web3Forms if configured
  if (!delivered && process.env.WEB3FORMS_ACCESS_KEY) {
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          name,
          email,
          subject,
          message: `Topic: ${topic}\n\n${message}`
        })
      });
      if (r.ok) {
        delivered = true;
        deliveryMethod = "web3forms";
      }
    } catch (_) {}
  }

  // 4. Built-in FormSubmit relay directly to sellpixnew@gmail.com
  if (!delivered) {
    try {
      const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(supportInbox)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: "https://toolsphere.online",
          Referer: "https://toolsphere.online/contact.html"
        },
        body: JSON.stringify({
          name,
          email,
          topic,
          message,
          _subject: subject,
          _replyto: email,
          _template: "table",
          _captcha: "false"
        })
      });
      const fsData = await r.json().catch(() => ({}));
      if (r.ok && (fsData.success === "true" || fsData.success === true || fsData.message)) {
        delivered = true;
        deliveryMethod = "formsubmit";
      }
    } catch (_) {}
  }

  console.log("SELLPIX_CONTACT:", JSON.stringify({
    to: supportInbox,
    name,
    email,
    topic,
    delivered,
    deliveryMethod,
    at: new Date().toISOString()
  }));

  return sendJson(res, 200, {
    ok: true,
    delivered,
    deliveryMethod,
    supportEmail: supportInbox
  });
}

async function getJsonBody(req) {
  if (req.body && typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
    return req.body;
  }
  if (typeof req.body === "string" && req.body.trim()) {
    try { return JSON.parse(req.body); } catch (_) { return {}; }
  }
  const raw = await readRawBody(req);
  if (!raw || raw.length === 0) return {};
  try { return JSON.parse(raw.toString("utf8")); } catch (_) { return {}; }
}

async function createWebRequestForMultipart(req) {
  const raw = Buffer.isBuffer(req.body)
    ? req.body
    : (typeof req.body === "string" ? Buffer.from(req.body) : await readRawBody(req));
  const cType = req.headers["content-type"] || "application/octet-stream";
  return new Request("http://localhost/upload", {
    method: "POST",
    headers: { "content-type": cType },
    body: raw
  });
}

function makeShimReq(jsonBody) {
  return {
    json: async () => jsonBody
  };
}

async function handler(req, res, forcedRoute = "") {
  try {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, x-admin-secret");

    if (req.method === "OPTIONS") {
      res.statusCode = 204;
      res.end();
      return;
    }

    const host = String(req.headers.host || "toolsphere.online").split(",")[0].trim();
    const safePath = "/" + String(req.url || "/").replace(/^\/+/, "");
    const urlObj = new URL(safePath, "http://localhost");
    const rawRoute = forcedRoute || urlObj.pathname.replace(/^\/api\/?/, "").replace(/^index\.js\/?/, "");
    const route = String(rawRoute || "").replace(/^\/+|\/+$/g, "");
    const detectedCountry = normalizeCountryCode(req.headers["x-vercel-ip-country"] || "IN");

    if (req.method === "GET" && (route === "aicredits-models" || urlObj.searchParams.get("models") === "1")) {
      const keys = getAiCreditsKeys();
      if (keys.length === 0) {
        return sendJson(res, 500, { error: "AICREDITS_API_KEY is not configured on the server." });
      }
      const mRes = await fetchWithTimeout("https://api.aicredits.in/v1/models", {
        headers: { Authorization: `Bearer ${keys[0]}` }
      }, 6000);
      const mData = await mRes.json().catch(() => ({}));
      return sendJson(res, mRes.status, mData);
    }

    if (req.method === "GET" && (route === "temp-img" || urlObj.searchParams.has("img"))) {
      const rawId = String(urlObj.searchParams.get("img") || urlObj.searchParams.get("id") || "").replace(/\.(jpg|jpeg|png|webp)$/i, "");
      if (!/^[a-zA-Z0-9_]+$/.test(rawId)) {
        res.statusCode = 400;
        res.end("Invalid image id");
        return;
      }
      const item = await storeGet(`tmp_img:${rawId}`);
      if (!item || !item.b64) {
        res.statusCode = 404;
        res.end("Image not found");
        return;
      }
      const imgBuf = Buffer.from(item.b64, "base64");
      res.statusCode = 200;
      res.setHeader("Content-Type", item.mime || "image/jpeg");
      res.setHeader("Content-Length", imgBuf.length);
      res.setHeader("Cache-Control", "public, max-age=300");
      res.end(imgBuf);
      return;
    }

    if (req.method === "GET" && (!route || route === "index" || route === "health" || route === "status")) {
      return sendJson(res, 200, {
        service: "ToolsSphere Vercel API",
        status: "online",
        node_version: process.version,
        cashfree_ready: Boolean(process.env.CASHFREE_APP_ID && process.env.CASHFREE_SECRET_KEY),
        hd_cutout_ready: getPoofKeys().length > 0, //: getPoofKeys().length,
        std_cutout_ready: getRemoveBgKeys().length > 0, //: getRemoveBgKeys().length,
        
        image_gen_ready: getAiCreditsKeys().length > 0,
        
        enhancer_ready: getNeroKeys().length > 0,
        google_login_ready: Boolean(process.env.GOOGLE_CLIENT_ID),
        email_otp_ready: Boolean(process.env.RESEND_API_KEY || process.env.BREVO_API_KEY),
        cloud_sync_ready: Boolean((process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL) && (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN))
      });
    }

    if (req.method === "POST") {
      const cType = String(req.headers["content-type"] || "").toLowerCase();

      if (cType.includes("multipart/form-data")) {
        const webReq = await createWebRequestForMultipart(req); webReq._isMultipart = true;
        if (route === "remove-bg") return await handleRemoveBg(webReq, res);
        if (route === "studio-scene") return await handleStudioScene(webReq, res);
        if (route === "enhance-image") return await handleEnhanceImage(webReq, res, `https://${host}`);
        return sendJson(res, 404, { error: "Multipart API route not found: " + route });
      }

      const jsonBody = await getJsonBody(req);
      const shimReq = makeShimReq(jsonBody);

      shimReq.headers = req.headers || {};
      if (route === "auth") return await handleAuth(shimReq, res, detectedCountry);
      if (route === "referral") return await handleReferral(shimReq, res);
      if (route === "create-order") return await handleCreateOrder(shimReq, res, detectedCountry);
      if (route === "verify-payment") return await handleVerifyPayment(shimReq, res);
      if (route === "enhance-image") return await handleEnhanceImage(shimReq, res, `https://${host}`);
      if (route === "generate-image") return await handleGenerateImage(shimReq, res);
      if (route === "generate-mannequin") return await handleGenerateMannequin(shimReq, res);
      if (route === "contact") return await handleContact(shimReq, res);
    }

    return sendJson(res, 404, { error: "API route not found: " + route });
  } catch (err) {
    return sendJson(res, 500, { error: err.message || "Internal Server Error" });
  }
}

module.exports = handler;
