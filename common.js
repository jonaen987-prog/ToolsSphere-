// ToolsSphere Shared Wallet, Verified Login, Refer & Earn, Achievements & Cashfree Config
window.SELLPIX_WORKER_URL = "/api";
window.CASHFREE_MODE = "production"; // "production" for live keys, "sandbox" for test keys

let authConfigCache = null;
let currentOtpChallenge = "";
let currentOtpEmail = "";

// Multi-Country & Currency Pricing (55 Cashfree-Supported Countries & Currencies; +30% international buffer, Starter ₹50 = $1 USD)
window.SELLPIX_COUNTRIES = {
  "IN": {
    "code": "IN",
    "flag": "🇮🇳",
    "name": "India",
    "currency": "INR",
    "symbol": "₹",
    "decimals": 0,
    "note": "India Domestic Pricing (UPI / Cards / NetBanking)",
    "prices": {
      "starter_50": 50,
      "seller_pro_150": 150,
      "catalog_pro_300": 300,
      "brand_studio_600": 600,
      "wholesale_1000": 1000
    }
  },
  "US": {
    "code": "US",
    "flag": "🇺🇸",
    "name": "United States",
    "currency": "USD",
    "symbol": "$",
    "decimals": 2,
    "note": "International Pricing (USD • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 1.0,
      "seller_pro_150": 2.5,
      "catalog_pro_300": 5.0,
      "brand_studio_600": 9.5,
      "wholesale_1000": 15.0
    }
  },
  "GB": {
    "code": "GB",
    "flag": "🇬🇧",
    "name": "United Kingdom",
    "currency": "GBP",
    "symbol": "£",
    "decimals": 2,
    "note": "International Pricing (GBP • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 0.8,
      "seller_pro_150": 2.0,
      "catalog_pro_300": 4.0,
      "brand_studio_600": 7.6,
      "wholesale_1000": 12.0
    }
  },
  "EU": {
    "code": "EU",
    "flag": "🇪🇺",
    "name": "European Union (EUR)",
    "currency": "EUR",
    "symbol": "€",
    "decimals": 2,
    "note": "International Pricing (EUR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 0.95,
      "seller_pro_150": 2.4,
      "catalog_pro_300": 4.75,
      "brand_studio_600": 9.0,
      "wholesale_1000": 14.25
    }
  },
  "DE": {
    "code": "DE",
    "flag": "🇩🇪",
    "name": "Germany",
    "currency": "EUR",
    "symbol": "€",
    "decimals": 2,
    "note": "International Pricing (EUR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 0.95,
      "seller_pro_150": 2.4,
      "catalog_pro_300": 4.75,
      "brand_studio_600": 9.0,
      "wholesale_1000": 14.25
    }
  },
  "FR": {
    "code": "FR",
    "flag": "🇫🇷",
    "name": "France",
    "currency": "EUR",
    "symbol": "€",
    "decimals": 2,
    "note": "International Pricing (EUR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 0.95,
      "seller_pro_150": 2.4,
      "catalog_pro_300": 4.75,
      "brand_studio_600": 9.0,
      "wholesale_1000": 14.25
    }
  },
  "IT": {
    "code": "IT",
    "flag": "🇮🇹",
    "name": "Italy",
    "currency": "EUR",
    "symbol": "€",
    "decimals": 2,
    "note": "International Pricing (EUR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 0.95,
      "seller_pro_150": 2.4,
      "catalog_pro_300": 4.75,
      "brand_studio_600": 9.0,
      "wholesale_1000": 14.25
    }
  },
  "ES": {
    "code": "ES",
    "flag": "🇪🇸",
    "name": "Spain",
    "currency": "EUR",
    "symbol": "€",
    "decimals": 2,
    "note": "International Pricing (EUR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 0.95,
      "seller_pro_150": 2.4,
      "catalog_pro_300": 4.75,
      "brand_studio_600": 9.0,
      "wholesale_1000": 14.25
    }
  },
  "NL": {
    "code": "NL",
    "flag": "🇳🇱",
    "name": "Netherlands",
    "currency": "EUR",
    "symbol": "€",
    "decimals": 2,
    "note": "International Pricing (EUR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 0.95,
      "seller_pro_150": 2.4,
      "catalog_pro_300": 4.75,
      "brand_studio_600": 9.0,
      "wholesale_1000": 14.25
    }
  },
  "IE": {
    "code": "IE",
    "flag": "🇮🇪",
    "name": "Ireland",
    "currency": "EUR",
    "symbol": "€",
    "decimals": 2,
    "note": "International Pricing (EUR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 0.95,
      "seller_pro_150": 2.4,
      "catalog_pro_300": 4.75,
      "brand_studio_600": 9.0,
      "wholesale_1000": 14.25
    }
  },
  "AE": {
    "code": "AE",
    "flag": "🇦🇪",
    "name": "United Arab Emirates",
    "currency": "AED",
    "symbol": "AED ",
    "decimals": 2,
    "note": "International Pricing (AED • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 3.7,
      "seller_pro_150": 9.25,
      "catalog_pro_300": 18.5,
      "brand_studio_600": 35.15,
      "wholesale_1000": 55.5
    }
  },
  "SA": {
    "code": "SA",
    "flag": "🇸🇦",
    "name": "Saudi Arabia",
    "currency": "SAR",
    "symbol": "SAR ",
    "decimals": 2,
    "note": "International Pricing (SAR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 3.75,
      "seller_pro_150": 9.4,
      "catalog_pro_300": 18.75,
      "brand_studio_600": 35.6,
      "wholesale_1000": 56.25
    }
  },
  "QA": {
    "code": "QA",
    "flag": "🇶🇦",
    "name": "Qatar",
    "currency": "QAR",
    "symbol": "QAR ",
    "decimals": 2,
    "note": "International Pricing (QAR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 3.65,
      "seller_pro_150": 9.1,
      "catalog_pro_300": 18.25,
      "brand_studio_600": 34.7,
      "wholesale_1000": 54.75
    }
  },
  "KW": {
    "code": "KW",
    "flag": "🇰🇼",
    "name": "Kuwait",
    "currency": "KWD",
    "symbol": "KWD ",
    "decimals": 2,
    "note": "International Pricing (KWD • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 0.3,
      "seller_pro_150": 0.8,
      "catalog_pro_300": 1.55,
      "brand_studio_600": 2.95,
      "wholesale_1000": 4.65
    }
  },
  "BH": {
    "code": "BH",
    "flag": "🇧🇭",
    "name": "Bahrain",
    "currency": "BHD",
    "symbol": "BHD ",
    "decimals": 2,
    "note": "International Pricing (BHD • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 0.4,
      "seller_pro_150": 0.95,
      "catalog_pro_300": 1.9,
      "brand_studio_600": 3.6,
      "wholesale_1000": 5.7
    }
  },
  "OM": {
    "code": "OM",
    "flag": "🇴🇲",
    "name": "Oman",
    "currency": "OMR",
    "symbol": "OMR ",
    "decimals": 2,
    "note": "International Pricing (OMR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 0.4,
      "seller_pro_150": 1.0,
      "catalog_pro_300": 1.95,
      "brand_studio_600": 3.7,
      "wholesale_1000": 5.85
    }
  },
  "CA": {
    "code": "CA",
    "flag": "🇨🇦",
    "name": "Canada",
    "currency": "CAD",
    "symbol": "CA$",
    "decimals": 2,
    "note": "International Pricing (CAD • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 1.4,
      "seller_pro_150": 3.5,
      "catalog_pro_300": 7.0,
      "brand_studio_600": 13.3,
      "wholesale_1000": 21.0
    }
  },
  "AU": {
    "code": "AU",
    "flag": "🇦🇺",
    "name": "Australia",
    "currency": "AUD",
    "symbol": "A$",
    "decimals": 2,
    "note": "International Pricing (AUD • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 1.55,
      "seller_pro_150": 3.9,
      "catalog_pro_300": 7.75,
      "brand_studio_600": 14.7,
      "wholesale_1000": 23.25
    }
  },
  "NZ": {
    "code": "NZ",
    "flag": "🇳🇿",
    "name": "New Zealand",
    "currency": "NZD",
    "symbol": "NZ$",
    "decimals": 2,
    "note": "International Pricing (NZD • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 1.7,
      "seller_pro_150": 4.25,
      "catalog_pro_300": 8.5,
      "brand_studio_600": 16.15,
      "wholesale_1000": 25.5
    }
  },
  "SG": {
    "code": "SG",
    "flag": "🇸🇬",
    "name": "Singapore",
    "currency": "SGD",
    "symbol": "S$",
    "decimals": 2,
    "note": "International Pricing (SGD • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 1.35,
      "seller_pro_150": 3.4,
      "catalog_pro_300": 6.75,
      "brand_studio_600": 12.8,
      "wholesale_1000": 20.25
    }
  },
  "MY": {
    "code": "MY",
    "flag": "🇲🇾",
    "name": "Malaysia",
    "currency": "MYR",
    "symbol": "RM ",
    "decimals": 2,
    "note": "International Pricing (MYR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 4.5,
      "seller_pro_150": 11.25,
      "catalog_pro_300": 22.5,
      "brand_studio_600": 42.75,
      "wholesale_1000": 67.5
    }
  },
  "JP": {
    "code": "JP",
    "flag": "🇯🇵",
    "name": "Japan",
    "currency": "JPY",
    "symbol": "¥",
    "decimals": 0,
    "note": "International Pricing (JPY • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 155,
      "seller_pro_150": 390,
      "catalog_pro_300": 800,
      "brand_studio_600": 1450,
      "wholesale_1000": 2300
    }
  },
  "KR": {
    "code": "KR",
    "flag": "🇰🇷",
    "name": "South Korea",
    "currency": "KRW",
    "symbol": "₩",
    "decimals": 0,
    "note": "International Pricing (KRW • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 1400,
      "seller_pro_150": 3500,
      "catalog_pro_300": 7000,
      "brand_studio_600": 13500,
      "wholesale_1000": 21000
    }
  },
  "HK": {
    "code": "HK",
    "flag": "🇭🇰",
    "name": "Hong Kong",
    "currency": "HKD",
    "symbol": "HK$",
    "decimals": 2,
    "note": "International Pricing (HKD • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 7.8,
      "seller_pro_150": 19.5,
      "catalog_pro_300": 39.0,
      "brand_studio_600": 74.1,
      "wholesale_1000": 117.0
    }
  },
  "TW": {
    "code": "TW",
    "flag": "🇹🇼",
    "name": "Taiwan",
    "currency": "TWD",
    "symbol": "NT$",
    "decimals": 0,
    "note": "International Pricing (TWD • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 32,
      "seller_pro_150": 80,
      "catalog_pro_300": 160,
      "brand_studio_600": 305,
      "wholesale_1000": 480
    }
  },
  "TH": {
    "code": "TH",
    "flag": "🇹🇭",
    "name": "Thailand",
    "currency": "THB",
    "symbol": "฿",
    "decimals": 0,
    "note": "International Pricing (THB • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 35,
      "seller_pro_150": 88,
      "catalog_pro_300": 175,
      "brand_studio_600": 330,
      "wholesale_1000": 500
    }
  },
  "ID": {
    "code": "ID",
    "flag": "🇮🇩",
    "name": "Indonesia",
    "currency": "IDR",
    "symbol": "Rp ",
    "decimals": 0,
    "note": "International Pricing (IDR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 16000,
      "seller_pro_150": 40000,
      "catalog_pro_300": 80000,
      "brand_studio_600": 152000,
      "wholesale_1000": 240000
    }
  },
  "PH": {
    "code": "PH",
    "flag": "🇵🇭",
    "name": "Philippines",
    "currency": "PHP",
    "symbol": "₱",
    "decimals": 0,
    "note": "International Pricing (PHP • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 58,
      "seller_pro_150": 145,
      "catalog_pro_300": 290,
      "brand_studio_600": 550,
      "wholesale_1000": 850
    }
  },
  "VN": {
    "code": "VN",
    "flag": "🇻🇳",
    "name": "Vietnam",
    "currency": "VND",
    "symbol": "₫",
    "decimals": 0,
    "note": "International Pricing (VND • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 25500,
      "seller_pro_150": 64000,
      "catalog_pro_300": 127500,
      "brand_studio_600": 242000,
      "wholesale_1000": 382500
    }
  },
  "BD": {
    "code": "BD",
    "flag": "🇧🇩",
    "name": "Bangladesh",
    "currency": "BDT",
    "symbol": "৳",
    "decimals": 0,
    "note": "International Pricing (BDT • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 120,
      "seller_pro_150": 300,
      "catalog_pro_300": 600,
      "brand_studio_600": 1150,
      "wholesale_1000": 1800
    }
  },
  "NP": {
    "code": "NP",
    "flag": "🇳🇵",
    "name": "Nepal",
    "currency": "NPR",
    "symbol": "रू ",
    "decimals": 0,
    "note": "International Pricing (NPR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 135,
      "seller_pro_150": 340,
      "catalog_pro_300": 700,
      "brand_studio_600": 1300,
      "wholesale_1000": 2000
    }
  },
  "LK": {
    "code": "LK",
    "flag": "🇱🇰",
    "name": "Sri Lanka",
    "currency": "LKR",
    "symbol": "Rs ",
    "decimals": 0,
    "note": "International Pricing (LKR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 300,
      "seller_pro_150": 750,
      "catalog_pro_300": 1500,
      "brand_studio_600": 2850,
      "wholesale_1000": 4500
    }
  },
  "BT": {
    "code": "BT",
    "flag": "🇧🇹",
    "name": "Bhutan",
    "currency": "BTN",
    "symbol": "Nu.",
    "decimals": 0,
    "note": "International Pricing (BTN • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 85,
      "seller_pro_150": 210,
      "catalog_pro_300": 425,
      "brand_studio_600": 800,
      "wholesale_1000": 1300
    }
  },
  "MV": {
    "code": "MV",
    "flag": "🇲🇻",
    "name": "Maldives",
    "currency": "MVR",
    "symbol": "Rf ",
    "decimals": 2,
    "note": "International Pricing (MVR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 15.5,
      "seller_pro_150": 38.75,
      "catalog_pro_300": 77.5,
      "brand_studio_600": 147.25,
      "wholesale_1000": 232.5
    }
  },
  "CH": {
    "code": "CH",
    "flag": "🇨🇭",
    "name": "Switzerland",
    "currency": "CHF",
    "symbol": "CHF ",
    "decimals": 2,
    "note": "International Pricing (CHF • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 0.9,
      "seller_pro_150": 2.25,
      "catalog_pro_300": 4.5,
      "brand_studio_600": 8.55,
      "wholesale_1000": 13.5
    }
  },
  "SE": {
    "code": "SE",
    "flag": "🇸🇪",
    "name": "Sweden",
    "currency": "SEK",
    "symbol": "kr ",
    "decimals": 0,
    "note": "International Pricing (SEK • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 11,
      "seller_pro_150": 28,
      "catalog_pro_300": 55,
      "brand_studio_600": 105,
      "wholesale_1000": 165
    }
  },
  "NO": {
    "code": "NO",
    "flag": "🇳🇴",
    "name": "Norway",
    "currency": "NOK",
    "symbol": "kr ",
    "decimals": 0,
    "note": "International Pricing (NOK • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 11,
      "seller_pro_150": 28,
      "catalog_pro_300": 55,
      "brand_studio_600": 105,
      "wholesale_1000": 165
    }
  },
  "DK": {
    "code": "DK",
    "flag": "🇩🇰",
    "name": "Denmark",
    "currency": "DKK",
    "symbol": "kr ",
    "decimals": 2,
    "note": "International Pricing (DKK • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 7.0,
      "seller_pro_150": 17.5,
      "catalog_pro_300": 35.0,
      "brand_studio_600": 66.5,
      "wholesale_1000": 105.0
    }
  },
  "PL": {
    "code": "PL",
    "flag": "🇵🇱",
    "name": "Poland",
    "currency": "PLN",
    "symbol": "zł ",
    "decimals": 2,
    "note": "International Pricing (PLN • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 4.0,
      "seller_pro_150": 10.0,
      "catalog_pro_300": 20.0,
      "brand_studio_600": 38.0,
      "wholesale_1000": 60.0
    }
  },
  "CZ": {
    "code": "CZ",
    "flag": "🇨🇿",
    "name": "Czech Republic",
    "currency": "CZK",
    "symbol": "Kč ",
    "decimals": 0,
    "note": "International Pricing (CZK • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 24,
      "seller_pro_150": 60,
      "catalog_pro_300": 120,
      "brand_studio_600": 230,
      "wholesale_1000": 360
    }
  },
  "HU": {
    "code": "HU",
    "flag": "🇭🇺",
    "name": "Hungary",
    "currency": "HUF",
    "symbol": "Ft ",
    "decimals": 0,
    "note": "International Pricing (HUF • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 380,
      "seller_pro_150": 950,
      "catalog_pro_300": 1900,
      "brand_studio_600": 3600,
      "wholesale_1000": 5500
    }
  },
  "RO": {
    "code": "RO",
    "flag": "🇷🇴",
    "name": "Romania",
    "currency": "RON",
    "symbol": "lei ",
    "decimals": 2,
    "note": "International Pricing (RON • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 4.7,
      "seller_pro_150": 11.75,
      "catalog_pro_300": 23.5,
      "brand_studio_600": 44.65,
      "wholesale_1000": 70.5
    }
  },
  "TR": {
    "code": "TR",
    "flag": "🇹🇷",
    "name": "Turkey",
    "currency": "TRY",
    "symbol": "₺",
    "decimals": 0,
    "note": "International Pricing (TRY • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 35,
      "seller_pro_150": 88,
      "catalog_pro_300": 175,
      "brand_studio_600": 330,
      "wholesale_1000": 500
    }
  },
  "IL": {
    "code": "IL",
    "flag": "🇮🇱",
    "name": "Israel",
    "currency": "ILS",
    "symbol": "₪",
    "decimals": 2,
    "note": "International Pricing (ILS • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 3.7,
      "seller_pro_150": 9.25,
      "catalog_pro_300": 18.5,
      "brand_studio_600": 35.15,
      "wholesale_1000": 55.5
    }
  },
  "BR": {
    "code": "BR",
    "flag": "🇧🇷",
    "name": "Brazil",
    "currency": "BRL",
    "symbol": "R$",
    "decimals": 2,
    "note": "International Pricing (BRL • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 5.8,
      "seller_pro_150": 14.5,
      "catalog_pro_300": 29.0,
      "brand_studio_600": 55.1,
      "wholesale_1000": 87.0
    }
  },
  "MX": {
    "code": "MX",
    "flag": "🇲🇽",
    "name": "Mexico",
    "currency": "MXN",
    "symbol": "MX$",
    "decimals": 0,
    "note": "International Pricing (MXN • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 20,
      "seller_pro_150": 50,
      "catalog_pro_300": 100,
      "brand_studio_600": 190,
      "wholesale_1000": 300
    }
  },
  "CO": {
    "code": "CO",
    "flag": "🇨🇴",
    "name": "Colombia",
    "currency": "COP",
    "symbol": "COL$",
    "decimals": 0,
    "note": "International Pricing (COP • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 4400,
      "seller_pro_150": 11000,
      "catalog_pro_300": 22000,
      "brand_studio_600": 42000,
      "wholesale_1000": 66000
    }
  },
  "CL": {
    "code": "CL",
    "flag": "🇨🇱",
    "name": "Chile",
    "currency": "CLP",
    "symbol": "CLP$",
    "decimals": 0,
    "note": "International Pricing (CLP • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 1000,
      "seller_pro_150": 2450,
      "catalog_pro_300": 4900,
      "brand_studio_600": 9500,
      "wholesale_1000": 14500
    }
  },
  "ZA": {
    "code": "ZA",
    "flag": "🇿🇦",
    "name": "South Africa",
    "currency": "ZAR",
    "symbol": "R ",
    "decimals": 0,
    "note": "International Pricing (ZAR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 18,
      "seller_pro_150": 45,
      "catalog_pro_300": 90,
      "brand_studio_600": 170,
      "wholesale_1000": 270
    }
  },
  "NG": {
    "code": "NG",
    "flag": "🇳🇬",
    "name": "Nigeria",
    "currency": "NGN",
    "symbol": "₦",
    "decimals": 0,
    "note": "International Pricing (NGN • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 1650,
      "seller_pro_150": 4100,
      "catalog_pro_300": 8000,
      "brand_studio_600": 15500,
      "wholesale_1000": 25000
    }
  },
  "KE": {
    "code": "KE",
    "flag": "🇰🇪",
    "name": "Kenya",
    "currency": "KES",
    "symbol": "KSh ",
    "decimals": 0,
    "note": "International Pricing (KES • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 130,
      "seller_pro_150": 325,
      "catalog_pro_300": 650,
      "brand_studio_600": 1250,
      "wholesale_1000": 1950
    }
  },
  "EG": {
    "code": "EG",
    "flag": "🇪🇬",
    "name": "Egypt",
    "currency": "EGP",
    "symbol": "EGP ",
    "decimals": 0,
    "note": "International Pricing (EGP • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 50,
      "seller_pro_150": 125,
      "catalog_pro_300": 250,
      "brand_studio_600": 475,
      "wholesale_1000": 750
    }
  },
  "GH": {
    "code": "GH",
    "flag": "🇬🇭",
    "name": "Ghana",
    "currency": "GHS",
    "symbol": "₵",
    "decimals": 2,
    "note": "International Pricing (GHS • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 16.0,
      "seller_pro_150": 40.0,
      "catalog_pro_300": 80.0,
      "brand_studio_600": 152.0,
      "wholesale_1000": 240.0
    }
  },
  "MU": {
    "code": "MU",
    "flag": "🇲🇺",
    "name": "Mauritius",
    "currency": "MUR",
    "symbol": "Rs ",
    "decimals": 0,
    "note": "International Pricing (MUR • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 46,
      "seller_pro_150": 115,
      "catalog_pro_300": 230,
      "brand_studio_600": 435,
      "wholesale_1000": 700
    }
  },
  "INTL": {
    "code": "INTL",
    "flag": "🌍",
    "name": "Other Country (USD)",
    "currency": "USD",
    "symbol": "$",
    "decimals": 2,
    "note": "International Pricing (USD • Global Cards, Apple Pay & Google Pay)",
    "prices": {
      "starter_50": 1.0,
      "seller_pro_150": 2.5,
      "catalog_pro_300": 5.0,
      "brand_studio_600": 9.5,
      "wholesale_1000": 15.0
    }
  }
};

window.SELLPIX_PACK_LIST = [
  { id: "plan_39",  badge: "STARTER",      badgeCls: "badge-free",     price: 39,  credits: 45,  popular: false, extraLabel: "" },
  { id: "plan_79",  badge: "MOST POPULAR", badgeCls: "badge-paid",     price: 79,  credits: 100, popular: true,  extraLabel: " (+13%)" },
  { id: "plan_139", badge: "PRO CREATOR",  badgeCls: "badge-paid",     price: 139, credits: 180, popular: false, extraLabel: " (+15%)" },
  { id: "plan_299", badge: "STUDIO MAX",   badgeCls: "badge-pro-gold", price: 299, credits: 450, popular: false, extraLabel: " (+33%)" }
];

function guessCountryFromTimezone() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const tzMap = {
      "Asia/Kolkata": "IN", "Asia/Calcutta": "IN",
      "Europe/London": "GB",
      "Europe/Berlin": "DE", "Europe/Paris": "FR", "Europe/Rome": "IT",
      "Europe/Madrid": "ES", "Europe/Amsterdam": "NL", "Europe/Dublin": "IE",
      "Europe/Zurich": "CH", "Europe/Stockholm": "SE", "Europe/Oslo": "NO",
      "Europe/Copenhagen": "DK", "Europe/Warsaw": "PL", "Europe/Prague": "CZ",
      "Europe/Budapest": "HU", "Europe/Bucharest": "RO", "Europe/Istanbul": "TR",
      "Asia/Dubai": "AE", "Asia/Riyadh": "SA", "Asia/Qatar": "QA",
      "Asia/Kuwait": "KW", "Asia/Bahrain": "BH", "Asia/Muscat": "OM",
      "Asia/Jerusalem": "IL",
      "Asia/Singapore": "SG", "Asia/Kuala_Lumpur": "MY", "Asia/Kuching": "MY",
      "Asia/Tokyo": "JP", "Asia/Seoul": "KR", "Asia/Hong_Kong": "HK",
      "Asia/Taipei": "TW", "Asia/Bangkok": "TH", "Asia/Jakarta": "ID",
      "Asia/Manila": "PH", "Asia/Ho_Chi_Minh": "VN", "Asia/Saigon": "VN",
      "Asia/Dhaka": "BD", "Asia/Kathmandu": "NP", "Asia/Katmandu": "NP",
      "Asia/Colombo": "LK", "Asia/Thimphu": "BT", "Indian/Maldives": "MV",
      "Pacific/Auckland": "NZ",
      "America/Sao_Paulo": "BR", "America/Mexico_City": "MX",
      "America/Bogota": "CO", "America/Santiago": "CL",
      "Africa/Johannesburg": "ZA", "Africa/Lagos": "NG",
      "Africa/Nairobi": "KE", "Africa/Cairo": "EG", "Africa/Accra": "GH",
      "Indian/Mauritius": "MU"
    };
    if (tzMap[tz]) return tzMap[tz];
    if (tz.startsWith("Europe/")) return "EU";
    if (tz.startsWith("Australia/")) return "AU";
    if (tz.startsWith("America/Toronto") || tz.startsWith("America/Vancouver") || tz.startsWith("America/Edmonton") || tz.startsWith("America/Winnipeg") || tz.startsWith("America/Halifax")) return "CA";
    if (tz.startsWith("America/")) return "US";
    return "INTL";
  } catch {
    return "IN";
  }
}

window.getSelectedCountry = function () {
  const saved = localStorage.getItem("sellpix_country");
  if (saved && window.SELLPIX_COUNTRIES[saved]) return saved;
  const user = getUser();
  if (user && user.country && window.SELLPIX_COUNTRIES[user.country]) return user.country;
  return guessCountryFromTimezone();
};

window.getCountryInfo = function (code) {
  const c = code || getSelectedCountry();
  return window.SELLPIX_COUNTRIES[c] || window.SELLPIX_COUNTRIES.INTL;
};

window.formatPackPrice = function (amount, countryCode) {
  const info = getCountryInfo(countryCode);
  const num = Number(amount) || 0;
  if (info.decimals === 0 || Number.isInteger(num)) {
    return `${info.symbol}${num.toLocaleString(info.currency === "INR" ? "en-IN" : "en-US")}`;
  }
  return `${info.symbol}${num.toFixed(2)}`;
};

window.formatPerCreditRate = function (amount, credits, countryCode) {
  const info = getCountryInfo(countryCode);
  const rate = (Number(amount) || 0) / Math.max(1, Number(credits) || 1);
  if (info.decimals === 0 && rate >= 1) return `${info.symbol}${rate.toFixed(2)}`;
  if (rate < 0.05) return `${info.symbol}${rate.toFixed(3)}`;
  return `${info.symbol}${rate.toFixed(2)}`;
};

window.buildCountryOptionsHtml = function (selectedCode, filterQuery = "") {
  const q = String(filterQuery || "").trim().toLowerCase();
  const list = Object.values(window.SELLPIX_COUNTRIES).filter(c => {
    if (!q) return true;
    return c.name.toLowerCase().includes(q) || c.currency.toLowerCase().includes(q) || c.code.toLowerCase().includes(q);
  });
  const finalList = list.length > 0 ? list : Object.values(window.SELLPIX_COUNTRIES);
  return finalList.map(c =>
    `<option value="${c.code}" ${c.code === selectedCode ? "selected" : ""}>${c.flag} ${c.name} (${c.currency})</option>`
  ).join("");
};

window.filterCountryDropdown = function (inputEl, selectId) {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  sel.innerHTML = buildCountryOptionsHtml(getSelectedCountry(), inputEl.value);
};

window.setSelectedCountry = function (code, silent = false) {
  const clean = window.SELLPIX_COUNTRIES[code] ? code : "IN";
  localStorage.setItem("sellpix_country", clean);
  localStorage.setItem("sellpix_country_manual", "true");

  const user = getUser();
  if (user && user.country !== clean) {
    user.country = clean;
    localStorage.setItem("sellpix_user", JSON.stringify(user));
    syncUserWalletToServer();
  }

  const pageSel = document.getElementById("pageCountrySelect");
  if (pageSel) {
    pageSel.innerHTML = buildCountryOptionsHtml(getSelectedCountry());
  }
  refreshAllCountryPricingUI();
  if (!silent) {
    const info = getCountryInfo(clean);
    toast(`Country & Currency: ${info.flag} ${info.name} (${info.currency})`);
  }
};

window.refreshAllCountryPricingUI = function () {
  const modalGrid = document.getElementById("pricingModalGrid");
  const modalSub = document.getElementById("pmSubtitle");
  if (modalSub) {
    modalSub.innerText = "Pay As You Go • No Expiry • 2% Cashfree Platform Fee added at checkout";
  }
  if (modalGrid) {
    modalGrid.className = "grid-4";
    modalGrid.innerHTML = window.SELLPIX_PACK_LIST.map(p => {
      const fee = Math.round(p.price * 0.02 * 100) / 100;
      const total = Math.round((p.price + fee) * 100) / 100;
      const perCr = (p.price / p.credits).toFixed(2);
      return `
        <div class="plan-card${p.popular ? " popular" : ""}">
          <div>
            <span class="badge ${p.badgeCls}">${p.badge}</span>
            <div class="plan-price">₹${p.price}</div>
            <p><strong>${p.credits} Credits • No Expiry</strong></p>
            <p style="font-size:0.78rem; color:#64748b; margin:9px 0; line-height:1.45;">
              ₹${perCr}/cr${p.extraLabel} • +2% Fee (₹${fee.toFixed(2)})<br/>
              <strong>${p.credits}</strong> HD/Ultra Cutouts • <strong>${Math.floor(p.credits / 2)}</strong> 4K Enhances
            </p>
          </div>
          <button class="btn btn-sm" style="width:100%;" onclick="buyPack('${p.id}')">Buy ₹${total.toFixed(2)}</button>
        </div>`;
    }).join("");
  }
  const modalCustomSlot = document.getElementById("modalCustomPackSlot") || (modalGrid && modalGrid.parentElement && (() => {
    const s = document.createElement("div");
    s.id = "modalCustomPackSlot";
    modalGrid.insertAdjacentElement("afterend", s);
    return s;
  })());
  if (modalCustomSlot) {
    const prevVal = document.getElementById("modalCustomAmtInput")?.value || 50;
    modalCustomSlot.innerHTML = buildCustomPackCardHtml("modal", prevVal);
  }

  const pageGrid = document.getElementById("pricingPageGrid");
  if (pageGrid) {
    pageGrid.className = "grid-4";
    pageGrid.innerHTML = window.SELLPIX_PACK_LIST.map(p => {
      const fee = Math.round(p.price * 0.02 * 100) / 100;
      const total = Math.round((p.price + fee) * 100) / 100;
      const perCr = (p.price / p.credits).toFixed(2);
      return `
        <div class="plan-card${p.popular ? " popular" : ""}">
          <div>
            <span class="badge ${p.badgeCls}">${p.badge}</span>
            <div class="plan-price">₹${p.price}</div>
            <p><strong>${p.credits} Universal Credits</strong></p>
            <ul class="plan-features">
              <li>✓ ₹${perCr}/cr${p.extraLabel} • Lifetime / No Expiry</li>
              <li>✓ +2% Cashfree Platform Fee (₹${fee.toFixed(2)})</li>
              <li>✓ Up to ${p.credits} HD/Ultra BG Cutouts</li>
              <li>✓ Or ${Math.floor(p.credits / 2)} AI 4K Enhances / Bulk Batches</li>
            </ul>
          </div>
          <button class="btn btn-sm" style="width:100%;" onclick="buyPack('${p.id}')">Pay ₹${total.toFixed(2)} (${p.credits} CR)</button>
        </div>`;
    }).join("");
  }
  const pageCustomSlot = document.getElementById("pageCustomPackSlot") || (pageGrid && pageGrid.parentElement && (() => {
    const s = document.createElement("div");
    s.id = "pageCustomPackSlot";
    pageGrid.insertAdjacentElement("afterend", s);
    return s;
  })());
  if (pageCustomSlot) {
    const prevVal = document.getElementById("pageCustomAmtInput")?.value || 50;
    pageCustomSlot.innerHTML = buildCustomPackCardHtml("page", prevVal);
  }
};

window.getUser = function () {
  try {
    const u = JSON.parse(localStorage.getItem("sellpix_user") || "null");
    return u && u.verified ? u : null;
  } catch {
    return null;
  }
};

window.getOrders = function () {
  try {
    return JSON.parse(localStorage.getItem("sellpix_orders") || "[]");
  } catch {
    return [];
  }
};

window.getReferralState = function () {
  try {
    const user = getUser();
    const saved = JSON.parse(localStorage.getItem("sellpix_referral_state") || "null");
    const clientShares = Math.min(10, Math.max(0, parseInt(localStorage.getItem("sellpix_share_count") || "0", 10) || 0));
    return {
      refCode: (saved && saved.refCode) || (user && user.refCode) || "",
      referredBy: (saved && saved.referredBy) || localStorage.getItem("sellpix_referred_by") || "",
      verifiedSignups: Number(saved?.verifiedSignups) || 0,
      shareCount: Math.max(Number(saved?.shareCount) || 0, clientShares),
      paidReferrals: Number(saved?.paidReferrals) || 0,
      totalEarned: Number(saved?.totalEarned) || 0,
      collected: Array.isArray(saved?.collected) ? saved.collected : [],
      history: Array.isArray(saved?.history) ? saved.history : []
    };
  } catch {
    return {
      refCode: "",
      referredBy: "",
      verifiedSignups: 0,
      shareCount: 0,
      paidReferrals: 0,
      totalEarned: 0,
      collected: [],
      history: []
    };
  }
};

function saveReferralState(refObj) {
  if (!refObj) return;
  const prev = getReferralState();
  const merged = {
    ...prev,
    ...refObj,
    shareCount: Math.max(Number(prev.shareCount) || 0, Number(refObj.shareCount) || 0),
    collected: Array.from(new Set([...(prev.collected || []), ...(refObj.collected || [])]))
  };
  localStorage.setItem("sellpix_referral_state", JSON.stringify(merged));
  localStorage.setItem("sellpix_share_count", String(merged.shareCount));
}

window.getDeviceFingerprint = function () {
  let fp = localStorage.getItem("sellpix_device_fp");
  if (!fp) {
    const raw = [
      navigator.userAgent || "",
      navigator.language || "",
      screen.width + "x" + screen.height,
      Intl.DateTimeFormat().resolvedOptions().timeZone || "",
      Math.random().toString(36).slice(2, 10)
    ].join("|");
    let hash = 0;
    for (let i = 0; i < raw.length; i++) {
      hash = ((hash << 5) - hash + raw.charCodeAt(i)) | 0;
    }
    fp = "dfp_" + Math.abs(hash).toString(36) + "_" + Date.now().toString(36).slice(-5);
    localStorage.setItem("sellpix_device_fp", fp);
  }
  return fp;
};

let isSyncingWallet = false;
// Bumped on every local balance change so a slow, older "pull" response can never overwrite a fresher balance
// (this was one of the reasons credits seemed to vanish right after a payment).
window.__spWalletVersion = 0;
window.__spVerifying = 0;

function syncUserWalletToServer(syncMode = "pull") {
  const user = getUser();
  const sessionToken = localStorage.getItem("sellpix_session_token");
  if (!user || !sessionToken || isSyncingWallet) return;
  if (syncMode === "pull" && window.__spVerifying > 0) return;

  const startVersion = window.__spWalletVersion;
  isSyncingWallet = true;
  fetch(`${window.SELLPIX_WORKER_URL}/auth`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      action: "sync",
      syncMode,
      sessionToken,
      country: getSelectedCountry(),
      credits: getCredits(),
      orders: getOrders()
    })
  })
    .then(async r => ({ status: r.status, data: await r.json().catch(() => ({})) }))
    .then(({ status, data: d }) => {
      // If the user logged out while this request was in flight, ignore response completely
      if (!getUser() || !localStorage.getItem("sellpix_session_token")) {
        return;
      }
      if (status === 401 && d && d.sessionReplaced) {
        // Another browser logged in or restored this account -> immediately log out this old session!
        localStorage.removeItem("sellpix_user");
        localStorage.removeItem("sellpix_session_token");
        localStorage.removeItem("sellpix_orders");
        localStorage.removeItem("sellpix_referral_state");
        localStorage.removeItem("sellpix_share_count");
        localStorage.setItem("sellpix_credits", "0");
        document.querySelectorAll("#walletCredits, #accModalCredits").forEach(el => (el.innerText = "0"));
        updateNavbarAccount();
        renderAuthModalBody();
        closeAuthModal();
        toast("Signed out: Your account was opened on another browser/device.");
        return;
      }
      if (d && d.ok) {
        if (d.sessionToken) {
          localStorage.setItem("sellpix_session_token", d.sessionToken);
          const box = document.getElementById("syncKeyDisplay");
          if (box) box.innerText = d.sessionToken;
        }
        if (Array.isArray(d.orders)) {
          localStorage.setItem("sellpix_orders", JSON.stringify(d.orders));
        }
        if (d.referral) saveReferralState(d.referral);

        const serverCr = window.normalizeCreditValue(d.credits);
        const localCr = getCredits();
        const stale = startVersion !== window.__spWalletVersion || window.__spVerifying > 0;
        if (!stale && Number.isFinite(serverCr) && serverCr !== localCr) {
          localStorage.setItem("sellpix_credits", String(serverCr));
          document.querySelectorAll("#walletCredits, #accModalCredits").forEach(el => (el.innerText = serverCr));
        }

        if (Number(d.pendingReferralCreditsAwarded) > 0) {
          toast(`Referral Commission: +${d.pendingReferralCreditsAwarded} Credits added from a friend's pack purchase!`);
        }
      }
    })
    .catch(() => {})
    .finally(() => {
      isSyncingWallet = false;
    });
}

// Guest starts with 0 credits; 2 Welcome Credits unlock immediately upon Verified Login
window.normalizeCreditValue = function (val) {
  const n = Number(val);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.round(n * 10) / 10;
};

window.getCredits = function () {
  const raw = localStorage.getItem("sellpix_credits");
  if (raw === null) {
    localStorage.setItem("sellpix_credits", "0");
    return 0;
  }
  return window.normalizeCreditValue(parseFloat(raw));
};

window.setCredits = function (val, pushToServer = true) {
  val = window.normalizeCreditValue(val);
  localStorage.setItem("sellpix_credits", String(val));
  window.__spWalletVersion = (window.__spWalletVersion || 0) + 1;
  document.querySelectorAll("#walletCredits, #accModalCredits").forEach(el => (el.innerText = val));
  if (pushToServer) {
    syncUserWalletToServer("push");
  }
};

window.getVisitorId = function () {
  const user = getUser();
  if (user && user.uid) return user.uid;
  let id = localStorage.getItem("sellpix_uid");
  if (!id) {
    id = "sp_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    localStorage.setItem("sellpix_uid", id);
  }
  return id;
};

window.updateNavbarAccount = function () {
  const profileBtn = document.getElementById("navProfileBtn");
  const avatarEl = document.getElementById("navProfileAvatar");
  const badgeEl = document.getElementById("navProfileBadge");
  if (!profileBtn || !avatarEl || !badgeEl) return;

  const user = getUser();
  const orders = getOrders();
  const hasSubscription = Boolean(user && user.verified && Array.isArray(orders) && orders.some(o => o && o.order_id && Number(o.credits) > 0));

  profileBtn.classList.remove("is-verified", "has-subscription");
  badgeEl.classList.remove("verified", "subscribed", "guest");

  if (user && user.verified) {
    const initial = String(user.name || "S").trim().charAt(0).toUpperCase() || "S";
    if (user.picture) {
      avatarEl.innerHTML = `<img src="${user.picture}" alt="${user.name}" style="width:100%;height:100%;border-radius:inherit;object-fit:cover;display:block;" />`;
    } else {
      avatarEl.textContent = initial;
    }

    if (hasSubscription) {
      profileBtn.classList.add("has-subscription");
      badgeEl.classList.add("subscribed");
      badgeEl.textContent = "✓";
      profileBtn.title = `${user.name} • Pro Subscriber Verified ✓ (Tap for Profile)`;
    } else {
      profileBtn.classList.add("is-verified");
      badgeEl.classList.add("verified");
      badgeEl.textContent = "✓";
      profileBtn.title = `${user.name} • Verified Account ✓ (Tap for Profile)`;
    }
  } else {
    avatarEl.textContent = "S";
    if (hasSubscription) {
      profileBtn.classList.add("has-subscription");
      badgeEl.classList.add("subscribed");
      badgeEl.textContent = "✓";
      profileBtn.title = "Active Credit Pack ✓ • Tap to Open Profile & Login";
    } else {
      badgeEl.classList.add("guest");
      badgeEl.textContent = "👤";
      profileBtn.title = "Tap S to Open Profile, Login & Country Settings";
    }
  }
};

window.toast = function (msg) {
  let t = document.getElementById("sellpixToast");
  if (!t) {
    t = document.createElement("div");
    t.id = "sellpixToast";
    t.className = "toast";
    t.setAttribute("role", "status");
    document.body.appendChild(t);
  }
  t.innerText = msg;
  t.classList.add("show");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("show"), 4400);
};
window.alert = function (msg) { window.toast(String(msg)); };

window.setStatusBar = function (el, text, loading = false) {
  if (!el) return;
  if (!text) {
    el.classList.remove("show");
    el.innerHTML = "";
    return;
  }
  el.innerHTML = loading
    ? `<span class="spinner"></span><span>${text}</span>`
    : `<span>${text}</span>`;
  el.classList.add("show");
};

window.openPricing = function () {
  const m = document.getElementById("pricingModal");
  if (m) { m.style.display = "flex"; document.body.style.overflow = "hidden"; }
};

window.closePricing = function () {
  const m = document.getElementById("pricingModal");
  if (m) { m.style.display = "none"; document.body.style.overflow = ""; }
};

async function fetchAuthConfig() {
  if (authConfigCache) return authConfigCache;
  try {
    const r = await fetch(`${window.SELLPIX_WORKER_URL}/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "config" })
    });
    authConfigCache = await r.json();
  } catch {
    authConfigCache = { googleClientId: "", emailOtpEnabled: false };
  }
  return authConfigCache;
}

function loadGoogleIdentityScript() {
  return new Promise((resolve) => {
    if (window.google && window.google.accounts && window.google.accounts.id) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client";
    s.async = true;
    s.defer = true;
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.head.appendChild(s);
  });
}

window.handleGoogleCredentialResponse = async function (response) {
  if (!response || !response.credential) return;
  toast("Verifying your Google account...");
  try {
    const res = await fetch(`${window.SELLPIX_WORKER_URL}/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
                action: "google",
        credential: response.credential,
        country: getSelectedCountry(),
        credits: getCredits(),
        bonusClaimed: localStorage.getItem("sellpix_bonus_claimed") === "true",
        referredBy: localStorage.getItem("sellpix_referred_by") || "",
        deviceFingerprint: getDeviceFingerprint()
      })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || "Google sign-in failed.");
    applyVerifiedSession(data);
  } catch (err) {
    toast(err.message);
  }
};

function applyVerifiedSession(data) {
  localStorage.setItem("sellpix_user", JSON.stringify(data.user));
  localStorage.setItem("sellpix_bonus_claimed", "true");
  if (data.user && data.user.country && window.SELLPIX_COUNTRIES[data.user.country]) {
    localStorage.setItem("sellpix_country", data.user.country);
  }
  if (data.sessionToken) localStorage.setItem("sellpix_session_token", data.sessionToken);
  localStorage.setItem("sellpix_orders", JSON.stringify(Array.isArray(data.orders) ? data.orders : []));
  if (data.referral) {
    localStorage.setItem("sellpix_referral_state", JSON.stringify(data.referral));
    localStorage.setItem("sellpix_share_count", String(data.referral.shareCount || 0));
  } else {
    localStorage.removeItem("sellpix_referral_state");
    localStorage.removeItem("sellpix_share_count");
  }

  localStorage.setItem("sellpix_credits", String(data.credits));
  document.querySelectorAll("#walletCredits, #accModalCredits").forEach(el => (el.innerText = data.credits));
  updateNavbarAccount();
  refreshAllCountryPricingUI();
  closeAuthModal();

  const bonusTxt = data.welcomeBonusAwarded > 0 ? ` (+${data.welcomeBonusAwarded} Welcome Credits unlocked!)` : "";
  const refTxt = data.pendingReferralCreditsAwarded > 0 ? ` (+${data.pendingReferralCreditsAwarded} Referral Credits added!)` : "";
  toast(`Verified Login: ${data.user.name}${bonusTxt}${refTxt}`);
}

window.openAuthModal = async function () {
  await renderAuthModalBody();
  const m = document.getElementById("authModal");
  if (m) { m.style.display = "flex"; document.body.style.overflow = "hidden"; }
};

window.closeAuthModal = function () {
  const m = document.getElementById("authModal");
  if (m) { m.style.display = "none"; document.body.style.overflow = ""; }
};

let currentAuthMode = "login"; // "login" | "signup" | "restore"
let pendingAuthPayload = {};

window.switchAuthTab = function (tab) {
  const loginPanel = document.getElementById("authLoginPanel");
  const restorePanel = document.getElementById("authRestorePanel");
  const tLogin = document.getElementById("tabLoginBtn");
  const tSignup = document.getElementById("tabSignupBtn");
  const tRestore = document.getElementById("tabRestoreBtn");

  const nameGroup = document.getElementById("signupNameGroup");
  const phoneGroup = document.getElementById("signupPhoneGroup");
  const emailGroup = document.getElementById("signupEmailGroup");
  const loginIdGroup = document.getElementById("loginIdentifierGroup");

  const sendBtn = document.getElementById("sendOtpBtn");
  const verifyBtn = document.getElementById("verifyOtpBtn");
  const otpStep2 = document.getElementById("otpStep2");
  if (!loginPanel || !restorePanel) return;

  currentAuthMode = tab;
  if (tLogin) tLogin.classList.toggle("active", tab === "login");
  if (tSignup) tSignup.classList.toggle("active", tab === "signup");
  if (tRestore) tRestore.classList.toggle("active", tab === "restore");

  if (tab === "restore") {
    loginPanel.style.display = "none";
    restorePanel.style.display = "block";
    return;
  }

  loginPanel.style.display = "block";
  restorePanel.style.display = "none";
  if (otpStep2) otpStep2.style.display = "none";
  currentOtpChallenge = "";

  if (tab === "signup") {
    if (nameGroup) nameGroup.style.display = "block";
    if (emailGroup) emailGroup.style.display = "block";
    if (phoneGroup) phoneGroup.style.display = "block";
    if (loginIdGroup) loginIdGroup.style.display = "none";
    if (sendBtn) sendBtn.innerText = "Send Sign Up OTP Code →";
    if (verifyBtn) verifyBtn.innerText = "Verify OTP & Create Account ✓";
  } else {
    if (nameGroup) nameGroup.style.display = "none";
    if (emailGroup) emailGroup.style.display = "none";
    if (phoneGroup) phoneGroup.style.display = "none";
    if (loginIdGroup) loginIdGroup.style.display = "block";
    if (sendBtn) sendBtn.innerText = "Send Login OTP Code →";
    if (verifyBtn) verifyBtn.innerText = "Verify OTP & Login ✓";
  }
};

async function renderAuthModalBody() {
  const body = document.getElementById("authModalBody");
  if (!body) return;
  const user = getUser();

  if (user && user.email) {
    const syncToken = localStorage.getItem("sellpix_session_token") || "Generating...";
    const orders = getOrders();
    const ref = getReferralState();
    const hasPaidSub = Array.isArray(orders) && orders.some(o => o && o.order_id && Number(o.credits) > 0);
    const orderHtml = orders.length
      ? orders.slice(0, 5).map(o => `
          <div class="order-row">
            <div>
              <strong>+${o.credits} Credits</strong>
              <span style="display:block; font-size:0.72rem; color:var(--muted);">${o.order_id} • ${o.date || ""}</span>
            </div>
            <span class="badge badge-free">₹${o.amount} PAID</span>
          </div>`).join("")
      : `<p style="font-size:0.82rem; color:var(--muted); padding:10px;">No credit pack purchases yet.</p>`;

    body.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; background:var(--primary-soft); padding:14px 16px; border-radius:14px; border:1px solid #c7d2fe; margin-top:14px;">
        <div style="display:flex; align-items:center; gap:12px;">
          <div class="user-avatar" style="width:40px; height:40px; font-size:1rem;">${String(user.name || "S").charAt(0).toUpperCase()}</div>
          <div>
            <strong style="display:block; font-size:1rem; color:var(--text);">${user.name} ${hasPaidSub ? '<span class="badge badge-pro-gold">PRO SUBSCRIBER ✓</span>' : '<span class="badge badge-free">VERIFIED ✓</span>'}</strong>
            <span style="font-size:0.81rem; color:var(--muted);">${user.email}${user.phone ? " • " + user.phone : ""}</span>
          </div>
        </div>
        <div style="text-align:right;">
          <span style="display:block; font-size:0.72rem; color:var(--muted); font-weight:700;">WALLET BALANCE</span>
          <strong style="font-size:1.25rem; color:var(--primary);"><span id="accModalCredits">${getCredits()}</span> Credits</strong>
        </div>
      </div>

      <div style="background:#f8fafc; border:1px solid var(--border); padding:12px 14px; border-radius:12px; margin-top:12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
          <label for="authAccountCountrySelect" style="font-size:0.82rem; font-weight:700; color:var(--text);">Country &amp; Billing Currency (55 Countries):</label>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <input type="text" class="form-input" style="flex:1; min-width:120px; padding:7px 10px; font-size:0.8rem;" placeholder="Search country..." oninput="filterCountryDropdown(this, 'authAccountCountrySelect')" />
          <select id="authAccountCountrySelect" class="form-input sellpix-country-select" style="flex:1.6; min-width:180px; padding:7px 10px; font-size:0.82rem;" onchange="setSelectedCountry(this.value)">
            ${buildCountryOptionsHtml(getSelectedCountry())}
          </select>
        </div>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; background:#ecfdf5; border:1px solid #a7f3d0; padding:12px 14px; border-radius:12px; margin-top:12px;">
        <div>
          <strong style="display:block; font-size:0.85rem; color:#065f46;">Referral Code: ${ref.refCode || user.refCode || ""}</strong>
          <span style="font-size:0.77rem; color:#047857;">${ref.verifiedSignups} Verified Signups • ${ref.totalEarned} Credits Earned</span>
        </div>
        <button type="button" class="btn btn-sm" onclick="closeAuthModal(); openReferralModal();">Refer & Achievements</button>
      </div>

      <div class="sync-key-box">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <strong style="font-size:0.85rem; color:var(--text);">Signed Wallet Sync Key</strong>
          <button type="button" class="btn btn-sm" onclick="copyWalletSyncKey()">Copy Key</button>
        </div>
        <p style="font-size:0.77rem; color:var(--muted); margin-top:4px;">Keep this backup key safe to restore your verified wallet on another phone or browser:</p>
        <div class="sync-key-code" id="syncKeyDisplay">${syncToken}</div>
      </div>

      <div style="margin-top:16px;">
        <strong style="font-size:0.86rem; color:var(--text);">Recent Credit Packs</strong>
        <div style="border:1px solid var(--border); border-radius:12px; margin-top:8px; background:#fff;">
          ${orderHtml}
        </div>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:18px;">
        <button type="button" class="btn btn-outline btn-sm" onclick="logoutUser()">Logout</button>
        <button type="button" class="btn btn-sm" onclick="closeAuthModal(); openPricing();">+ Add More Credits</button>
      </div>
    `;
    if (!localStorage.getItem("sellpix_session_token")) syncUserWalletToServer();
    return;
  }

  const cfg = await fetchAuthConfig();
  const hasGoogle = Boolean(cfg.googleClientId);
  const incomingRef = localStorage.getItem("sellpix_referred_by") || "";
  const bonusNote = localStorage.getItem("sellpix_bonus_claimed") === "true"
    ? "Login or Sign Up with a verified email & phone to keep your credits protected."
    : "New users unlock <strong>2 Free Welcome Credits</strong> immediately upon Sign Up!";

  body.innerHTML = `
    ${incomingRef ? `<div style="background:#ecfdf5; border:1px solid #a7f3d0; color:#065f46; font-size:0.8rem; font-weight:600; padding:8px 12px; border-radius:10px; margin-top:12px;">✓ Referral Invite Applied (${incomingRef})</div>` : ""}

    <div class="auth-tabs">
      <button type="button" class="auth-tab active" id="tabLoginBtn" onclick="switchAuthTab('login')">Login</button>
      <button type="button" class="auth-tab" id="tabSignupBtn" onclick="switchAuthTab('signup')">Sign Up</button>
      <button type="button" class="auth-tab" id="tabRestoreBtn" onclick="switchAuthTab('restore')">Sync Key</button>
    </div>

    <div id="authLoginPanel">
      <div style="margin-bottom:13px; background:linear-gradient(180deg, #f8f9ff, #f1f5f9); border:1px solid #c7d2fe; padding:11px 12px; border-radius:12px;">
        <label for="loginCountrySelect" style="display:block; font-weight:700; font-size:0.82rem; color:var(--text); margin-bottom:6px;">Select Your Country &amp; Currency</label>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <input type="text" class="form-input" style="flex:1; min-width:110px; padding:8px 10px; font-size:0.82rem;" placeholder="Search..." oninput="filterCountryDropdown(this, 'loginCountrySelect')" />
          <select id="loginCountrySelect" class="form-input sellpix-country-select" style="flex:1.7; min-width:180px; padding:8px 10px; font-size:0.84rem;" onchange="setSelectedCountry(this.value)">
            ${buildCountryOptionsHtml(getSelectedCountry())}
          </select>
        </div>
      </div>

      ${hasGoogle ? `
        <div id="googleBtnContainer" style="display:flex; justify-content:center; margin-bottom:14px;"></div>
        <div style="text-align:center; font-size:0.78rem; color:var(--muted); margin-bottom:12px;">— OR CONTINUE WITH VERIFICATION CODE —</div>
      ` : ""}

      <div id="otpStep1">
        <div id="signupNameGroup" style="display:none; margin-bottom:12px;">
          <label style="display:block; font-weight:600; font-size:0.84rem; margin-bottom:4px;">Your Name / Shop Name <span style="color:#dc2626;">*</span></label>
          <input type="text" id="otpNameInput" class="form-input" maxlength="40" placeholder="e.g. Izhar Khan / Royal Fashion" />
        </div>

        <div id="signupEmailGroup" style="display:none; margin-bottom:12px;">
          <label style="display:block; font-weight:600; font-size:0.84rem; margin-bottom:4px;">Gmail / Email Address <span style="color:#dc2626;">*</span></label>
          <input type="email" id="otpSignupEmailInput" class="form-input" placeholder="e.g. seller@gmail.com" />
        </div>

        <div id="signupPhoneGroup" style="display:none; margin-bottom:12px;">
          <label style="display:block; font-weight:600; font-size:0.84rem; margin-bottom:4px;">Mobile / Phone Number <span style="color:#dc2626;">*</span></label>
          <input type="tel" id="otpSignupPhoneInput" class="form-input" inputmode="tel" maxlength="16" placeholder="e.g. 9876543210" />
        </div>

        <div id="loginIdentifierGroup" style="margin-bottom:14px;">
          <label style="display:block; font-weight:600; font-size:0.84rem; margin-bottom:4px;">Registered Gmail / Email or 10-Digit Phone Number</label>
          <input type="text" id="otpLoginIdInput" class="form-input" placeholder="e.g. seller@gmail.com or 9876543210" value="${currentOtpEmail}" />
        </div>

        <button type="button" class="btn" id="sendOtpBtn" style="width:100%; padding:12px;" onclick="sendEmailOtpCode()">Send Login OTP Code →</button>
      </div>

      <div id="otpStep2" style="display:none; margin-top:14px; padding-top:14px; border-top:1px solid var(--border);">
        <p style="font-size:0.82rem; color:var(--success); font-weight:600; margin-bottom:8px;" id="otpSentMsg">✓ Verification code sent</p>
        <div style="margin-bottom:12px;">
          <label style="display:block; font-weight:600; font-size:0.84rem; margin-bottom:4px;">Enter 6-Digit Verification Code</label>
          <input type="text" id="otpCodeInput" class="form-input" inputmode="numeric" maxlength="6" placeholder="123456" style="letter-spacing:4px; font-weight:700; text-align:center; font-size:1.1rem;" />
        </div>
        <button type="button" class="btn" id="verifyOtpBtn" style="width:100%; padding:12px;" onclick="verifyEmailOtpCode()">Verify OTP & Login ✓</button>
      </div>

      <p style="font-size:0.77rem; color:var(--muted); text-align:center; margin-top:12px;">${bonusNote}</p>
    </div>

    <div id="authRestorePanel" style="display:none;">
      <div id="restoreStep1">
        <p style="font-size:0.84rem; color:var(--muted); margin-bottom:10px;">Paste your saved <strong>SPX2...</strong> Sync Key below. For security, a <strong>6-digit OTP</strong> will be sent to your registered email, and any previous browser session will be logged out:</p>
        <textarea id="restoreTokenInput" class="form-input" rows="3" placeholder="SPX2.eyJ..."></textarea>
        <button type="button" class="btn" id="restoreSendOtpBtn" style="width:100%; margin-top:12px;" onclick="requestRestoreOtp()">Send Security OTP to Registered Email →</button>
      </div>
      <div id="restoreStep2" style="display:none; margin-top:14px; padding-top:14px; border-top:1px solid var(--border);">
        <p style="font-size:0.82rem; color:var(--success); font-weight:600; margin-bottom:8px;" id="restoreOtpSentMsg">✓ Security OTP sent to your email</p>
        <div style="margin-bottom:12px;">
          <label style="display:block; font-weight:600; font-size:0.84rem; margin-bottom:4px;">Enter 6-Digit Security Code</label>
          <input type="text" id="restoreOtpCodeInput" class="form-input" inputmode="numeric" maxlength="6" placeholder="123456" style="letter-spacing:4px; font-weight:700; text-align:center; font-size:1.1rem;" />
        </div>
        <button type="button" class="btn" id="restoreVerifyBtn" style="width:100%; padding:12px;" onclick="verifyRestoreOtp()">Verify OTP &amp; Restore Wallet ✓</button>
      </div>
    </div>
  `;

  if (hasGoogle) {
    const loaded = await loadGoogleIdentityScript();
    const container = document.getElementById("googleBtnContainer");
    if (loaded && container && window.google?.accounts?.id) {
      window.google.accounts.id.initialize({
        client_id: cfg.googleClientId,
        callback: window.handleGoogleCredentialResponse
      });
      window.google.accounts.id.renderButton(container, {
        theme: "outline",
        size: "large",
        width: 340,
        text: "continue_with"
      });
    }
  }
}

window.sendEmailOtpCode = async function () {
  const mode = currentAuthMode === "signup" ? "signup" : "login";
  const name = (document.getElementById("otpNameInput")?.value || "").trim();
  const signupEmail = (document.getElementById("otpSignupEmailInput")?.value || "").trim().toLowerCase();
  const signupPhone = (document.getElementById("otpSignupPhoneInput")?.value || "").trim();
  const loginId = (document.getElementById("otpLoginIdInput")?.value || "").trim();

  if (mode === "signup") {
    if (name.length < 2) return toast("Please enter your Name to sign up.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupEmail)) return toast("Please enter a valid Gmail / email address.");
    const phoneDigits = signupPhone.replace(/\D+/g, "");
    if (phoneDigits.length < 10) return toast("Please enter a valid 10-digit mobile / phone number.");
  } else {
    if (!loginId) return toast("Please enter your registered Gmail/email or 10-digit phone number.");
  }

  const btn = document.getElementById("sendOtpBtn");
  btn.disabled = true;
  btn.innerText = "Sending OTP...";

  const payload = mode === "signup"
    ? { action: "send-otp", authMode: "signup", email: signupEmail, phone: signupPhone, name }
    : { action: "send-otp", authMode: "login", identifier: loginId };

  try {
    const res = await fetch(`${window.SELLPIX_WORKER_URL}/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      if (res.status === 409) {
        toast("This email or phone number is already used. Switching to Login...");
        switchAuthTab("login");
        const lInp = document.getElementById("otpLoginIdInput");
        if (lInp) lInp.value = signupEmail || signupPhone;
        return;
      }
      if (res.status === 404) {
        toast("No account found. Please Sign Up first.");
        switchAuthTab("signup");
        const eInp = document.getElementById("otpSignupEmailInput");
        const pInp = document.getElementById("otpSignupPhoneInput");
        if (loginId.includes("@") && eInp) eInp.value = loginId;
        else if (pInp) pInp.value = loginId;
        return;
      }
      throw new Error(data.error || "Unable to send verification code.");
    }

    currentOtpChallenge = data.challengeToken;
    pendingAuthPayload = {
      authMode: mode,
      email: mode === "signup" ? signupEmail : (loginId.includes("@") ? loginId.toLowerCase() : ""),
      phone: mode === "signup" ? signupPhone : (!loginId.includes("@") ? loginId : ""),
      name
    };
    currentOtpEmail = pendingAuthPayload.email || loginId;

    document.getElementById("otpSentMsg").innerText = `✓ 6-digit OTP sent to ${data.maskedDestination || currentOtpEmail} (Check Inbox or Spam)`;
    document.getElementById("otpStep2").style.display = "block";
    document.getElementById("otpCodeInput").focus();
    toast("Verification OTP sent!");
  } catch (err) {
    toast(err.message);
  } finally {
    btn.disabled = false;
    btn.innerText = "Resend OTP";
  }
};

window.verifyEmailOtpCode = async function () {
  const otp = document.getElementById("otpCodeInput").value.trim();
  const mode = pendingAuthPayload.authMode || (currentAuthMode === "signup" ? "signup" : "login");
  const name = mode === "signup" ? ((document.getElementById("otpNameInput")?.value || "").trim() || pendingAuthPayload.name || "") : "";

  if (!/^\d{6}$/.test(otp)) {
    return toast("Please enter the 6-digit verification code.");
  }
  const btn = document.getElementById("verifyOtpBtn");
  btn.disabled = true;
  btn.innerText = "Verifying...";

  try {
    const res = await fetch(`${window.SELLPIX_WORKER_URL}/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "verify-otp",
        authMode: mode,
        email: pendingAuthPayload.email || "",
        phone: pendingAuthPayload.phone || "",
        country: getSelectedCountry(),
        otp,
        name,
        challengeToken: currentOtpChallenge,
        credits: getCredits(),
        bonusClaimed: localStorage.getItem("sellpix_bonus_claimed") === "true",
        referredBy: localStorage.getItem("sellpix_referred_by") || "",
        deviceFingerprint: getDeviceFingerprint()
      })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || "Code verification failed.");
    applyVerifiedSession(data);
  } catch (err) {
    toast(err.message);
  } finally {
    btn.disabled = false;
    btn.innerText = mode === "signup" ? "Verify OTP & Create Account ✓" : "Verify OTP & Login ✓";
  }
};

let currentRestoreChallenge = "";

window.requestRestoreOtp = async function () {
  const token = document.getElementById("restoreTokenInput").value.trim();
  if (!token) return toast("Please paste your SPX2... Sync Key first.");
  const btn = document.getElementById("restoreSendOtpBtn");
  btn.disabled = true;
  btn.innerText = "Sending Security OTP...";

  try {
    const res = await fetch(`${window.SELLPIX_WORKER_URL}/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "restore-request-otp", sessionToken: token })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || "Invalid Sync Key.");

    currentRestoreChallenge = data.challengeToken;
    document.getElementById("restoreOtpSentMsg").innerText = `✓ 6-digit security code sent to ${data.maskedEmail}`;
    document.getElementById("restoreStep2").style.display = "block";
    document.getElementById("restoreOtpCodeInput").focus();
    toast("Security OTP sent to your registered email!");
  } catch (err) {
    toast(err.message);
  } finally {
    btn.disabled = false;
    btn.innerText = "Resend Security OTP";
  }
};

window.verifyRestoreOtp = async function () {
  const token = document.getElementById("restoreTokenInput").value.trim();
  const otp = document.getElementById("restoreOtpCodeInput").value.trim();
  if (!token) return toast("Sync Key is missing.");
  if (!/^\d{6}$/.test(otp)) return toast("Please enter the 6-digit security code from your email.");

  const btn = document.getElementById("restoreVerifyBtn");
  btn.disabled = true;
  btn.innerText = "Verifying & Restoring...";

  try {
    const res = await fetch(`${window.SELLPIX_WORKER_URL}/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "restore-verify-otp",
        sessionToken: token,
        otp,
        challengeToken: currentRestoreChallenge
      })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || "Restore verification failed.");

    localStorage.setItem("sellpix_user", JSON.stringify(data.user));
    localStorage.setItem("sellpix_session_token", data.sessionToken);
    localStorage.setItem("sellpix_bonus_claimed", "true");
    if (data.user && data.user.country && window.SELLPIX_COUNTRIES[data.user.country]) {
      localStorage.setItem("sellpix_country", data.user.country);
    }
    if (Array.isArray(data.orders)) {
      localStorage.setItem("sellpix_orders", JSON.stringify(data.orders));
    }
    if (data.referral) saveReferralState(data.referral);

    const exactCredits = Math.max(0, Number(data.credits) || 0);
    setCredits(exactCredits, false);
    updateNavbarAccount();
    refreshAllCountryPricingUI();
    renderAuthModalBody();
    toast(`Wallet Restored (${exactCredits} Credits)! Previous browser session signed out.`);
  } catch (err) {
    toast(err.message);
  } finally {
    btn.disabled = false;
    btn.innerText = "Verify OTP & Restore Wallet ✓";
  }
};

window.copyWalletSyncKey = function () {
  const token = localStorage.getItem("sellpix_session_token");
  if (!token) return toast("Generating your Sync Key, please try again in a moment.");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(token).then(() => toast("Signed Wallet Sync Key copied!"));
  } else {
    toast("Please select and copy the key manually.");
  }
};

window.logoutUser = function () {
  // Keep sellpix_device_fp & sellpix_bonus_claimed so free welcome bonus cannot be farmed,
  // while completely clearing account, session token, wallet credits, orders, and referral state.
  localStorage.removeItem("sellpix_user");
  localStorage.removeItem("sellpix_session_token");
  localStorage.removeItem("sellpix_orders");
  localStorage.removeItem("sellpix_referral_state");
  localStorage.removeItem("sellpix_share_count");
  localStorage.removeItem("sellpix_claimed_orders");
  localStorage.setItem("sellpix_credits", "0");

  document.querySelectorAll("#walletCredits, #accModalCredits").forEach(el => (el.innerText = "0"));
  currentOtpChallenge = "";
  currentOtpEmail = "";
  currentRestoreChallenge = "";

  try {
    if (window.google && window.google.accounts && window.google.accounts.id) {
      window.google.accounts.id.disableAutoSelect();
    }
  } catch (_) {}

  updateNavbarAccount();
  renderAuthModalBody();
  renderReferralModalBody();
  closeAuthModal();
  toast("Logged out successfully.");
};

// ================= REFER & EARN + ACHIEVEMENTS MODAL =================

window.openReferralModal = async function () {
  const m = document.getElementById("referralModal");
  if (m) {
    m.style.display = "flex";
    document.body.style.overflow = "hidden";
  }
  renderReferralModalBody();

  const user = getUser();
  const sessionToken = localStorage.getItem("sellpix_session_token");
  if (user && sessionToken) {
    try {
      const res = await fetch(`${window.SELLPIX_WORKER_URL}/referral`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "status",
          sessionToken,
          clientShareCount: getReferralState().shareCount
        })
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        if (data.referral) saveReferralState(data.referral);
        if (Number(data.pendingCredited) > 0 && Number(data.credits) > getCredits()) {
          localStorage.setItem("sellpix_credits", String(data.credits));
          document.querySelectorAll("#walletCredits, #accModalCredits").forEach(el => (el.innerText = data.credits));
          toast(`Instant Referral Reward: +${data.pendingCredited} Credits added to your wallet!`);
        }
        renderReferralModalBody();
      }
    } catch (_) {}
  }
};

window.closeReferralModal = function () {
  const m = document.getElementById("referralModal");
  if (m) {
    m.style.display = "none";
    document.body.style.overflow = "";
  }
};

window.switchRefTab = function (tab) {
  const refPanel = document.getElementById("refTabPanel");
  const achPanel = document.getElementById("achTabPanel");
  const b1 = document.getElementById("tabRefBtn");
  const b2 = document.getElementById("tabAchBtn");
  if (!refPanel || !achPanel) return;
  if (tab === "achievements") {
    refPanel.style.display = "none";
    achPanel.style.display = "block";
    b1.classList.remove("active");
    b2.classList.add("active");
  } else {
    refPanel.style.display = "block";
    achPanel.style.display = "none";
    b1.classList.add("active");
    b2.classList.remove("active");
  }
};

function recordShareProgress() {
  const user = getUser();
  if (!user) return;
  const st = getReferralState();
  const nextCount = Math.min(10, (Number(st.shareCount) || 0) + 1);
  saveReferralState({ shareCount: nextCount });

  const sessionToken = localStorage.getItem("sellpix_session_token");
  if (sessionToken) {
    fetch(`${window.SELLPIX_WORKER_URL}/referral`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "record-share",
        sessionToken,
        clientShareCount: nextCount
      })
    })
      .then(r => r.json())
      .then(d => {
        if (d && d.ok && d.referral) {
          saveReferralState(d.referral);
          renderReferralModalBody();
        }
      })
      .catch(() => {});
  }
  renderReferralModalBody();
}

window.copyReferralLink = function () {
  const user = getUser();
  if (!user) {
    closeReferralModal();
    openAuthModal();
    return toast("Please complete verified login first to generate your referral link.");
  }
  const ref = getReferralState();
  const code = ref.refCode || user.refCode;
  const shareUrl = `${window.location.origin}/?ref=${code}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareUrl).then(() => {
      toast("Referral link copied! Share it with fellow sellers.");
      recordShareProgress();
    });
  } else {
    toast("Please copy your referral link from the box.");
    recordShareProgress();
  }
};

window.shareReferralWhatsApp = function () {
  const user = getUser();
  if (!user) {
    closeReferralModal();
    openAuthModal();
    return toast("Please complete verified login first to share your referral link.");
  }
  const ref = getReferralState();
  const code = ref.refCode || user.refCode;
  const shareUrl = `${window.location.origin}/?ref=${code}`;
  const msg = encodeURIComponent(`Create 1000x1000 Meesho & Amazon product photos and AI mannequin catalog images in seconds on ToolsSphere! Join with my link: ${shareUrl}`);
  recordShareProgress();
  window.open(`https://wa.me/?text=${msg}`, "_blank", "noopener");
};

window.collectMilestoneReward = async function (rewardId, btnEl) {
  const user = getUser();
  const sessionToken = localStorage.getItem("sellpix_session_token");
  if (!user || !sessionToken) {
    closeReferralModal();
    openAuthModal();
    return toast("Please complete verified login to collect rewards.");
  }

  if (btnEl) {
    btnEl.disabled = true;
    btnEl.innerText = "Collecting...";
  }

  try {
    const res = await fetch(`${window.SELLPIX_WORKER_URL}/referral`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "collect",
        rewardId,
        sessionToken,
        clientShareCount: getReferralState().shareCount
      })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || "Unable to collect reward.");
    }

    if (data.sessionToken) localStorage.setItem("sellpix_session_token", data.sessionToken);
    if (data.referral) saveReferralState(data.referral);
    localStorage.setItem("sellpix_credits", String(data.credits));
    document.querySelectorAll("#walletCredits, #accModalCredits").forEach(el => (el.innerText = data.credits));

    renderReferralModalBody();
    toast(`Congratulations! +${data.awarded} Free Credits added to your wallet!`);
  } catch (err) {
    toast(err.message);
    if (btnEl) {
      btnEl.disabled = false;
      renderReferralModalBody();
    }
  }
};

function renderMilestoneCard({ id, badge, title, desc, current, target, credits, collected }) {
  const isCollected = collected.includes(id);
  const clamped = Math.min(target, Math.max(0, current));
  const pct = Math.min(100, Math.round((clamped / target) * 100));
  const unlocked = current >= target;

  let actionBtn = "";
  if (isCollected) {
    actionBtn = `<span class="badge badge-free" style="padding:6px 12px;">Collected ✓</span>`;
  } else if (unlocked) {
    actionBtn = `<button type="button" class="btn btn-sm" onclick="collectMilestoneReward('${id}', this)">Collect +${credits} Credits</button>`;
  } else {
    actionBtn = `<button type="button" class="btn btn-outline btn-sm" disabled>${clamped} / ${target}</button>`;
  }

  return `
    <div class="milestone-card ${unlocked && !isCollected ? "unlocked" : ""}">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
        <div style="flex:1; min-width:190px;">
          <span class="badge ${isCollected ? "badge-free" : "badge-paid"}">${badge} • ONE-TIME</span>
          <strong style="display:block; font-size:0.94rem; color:var(--text); margin-top:6px;">${title}</strong>
          <p style="font-size:0.8rem; color:var(--muted); margin-top:2px;">${desc}</p>
        </div>
        <div style="text-align:right;">
          <strong style="display:block; font-size:0.92rem; color:var(--primary); margin-bottom:6px;">+${credits} Credits</strong>
          ${actionBtn}
        </div>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${pct}%;"></div>
      </div>
    </div>
  `;
}

function renderReferralModalBody() {
  const body = document.getElementById("referralModalBody");
  if (!body) return;

  const user = getUser();
  const ref = getReferralState();
  const code = ref.refCode || (user && user.refCode) || "SIGN-IN";
  const shareUrl = user ? `${window.location.origin}/?ref=${code}` : `${window.location.origin}/?ref=YOUR_CODE`;

  const historyHtml = ref.history && ref.history.length
    ? ref.history.slice(0, 5).map(h => `
        <div class="order-row">
          <div>
            <strong>${h.label}</strong>
            <span style="display:block; font-size:0.72rem; color:var(--muted);">${h.date || ""}</span>
          </div>
          <span class="badge badge-free">+${h.credits} CR</span>
        </div>`).join("")
    : `<p style="font-size:0.81rem; color:var(--muted); padding:10px;">No referral or achievement credits collected yet.</p>`;

  body.innerHTML = `
    ${!user ? `
      <div style="background:#fffbeb; border:1px solid #fde68a; color:#92400e; padding:12px 14px; border-radius:12px; margin-top:12px; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
        <span style="font-size:0.83rem; font-weight:600;">Sign in with a verified account to activate your personal referral link & collect rewards.</span>
        <button type="button" class="btn btn-sm" onclick="closeReferralModal(); openAuthModal();">Sign In Now</button>
      </div>
    ` : ""}

    <div class="ref-link-box">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
        <span style="font-size:0.78rem; font-weight:700; color:var(--primary); letter-spacing:0.3px;">YOUR UNIQUE REFERRAL LINK (${code})</span>
      </div>
      <div class="ref-url-row">
        <input type="text" class="form-input" readonly value="${shareUrl}" style="font-size:0.82rem; background:#fff;" onclick="this.select()" />
        <button type="button" class="btn btn-sm" onclick="copyReferralLink()">Copy Link</button>
        <button type="button" class="btn btn-dark btn-sm" onclick="shareReferralWhatsApp()">WhatsApp</button>
      </div>
    </div>

    <div class="grid-3" style="margin-top:12px; gap:10px;">
      <div class="mini-stat-card">
        <strong>${ref.verifiedSignups}</strong>
        <span>Verified Signups</span>
      </div>
      <div class="mini-stat-card">
        <strong>${ref.paidReferrals}</strong>
        <span>Paid Referrals</span>
      </div>
      <div class="mini-stat-card">
        <strong>${ref.totalEarned}</strong>
        <span>Credits Earned</span>
      </div>
    </div>

    <div class="auth-tabs">
      <button type="button" class="auth-tab active" id="tabRefBtn" onclick="switchRefTab('referral')">Referral Rewards</button>
      <button type="button" class="auth-tab" id="tabAchBtn" onclick="switchRefTab('achievements')">Achievements (2)</button>
    </div>

    <div id="refTabPanel">
      ${renderMilestoneCard({
        id: "ref_5",
        badge: "REFERRAL SIGNUP BONUS",
        title: "Invite 5 New Verified Sellers",
        desc: "Share your link with friends. Once 5 new users sign up with verified accounts, collect 2 free credits.",
        current: ref.verifiedSignups,
        target: 5,
        credits: 2,
        collected: ref.collected
      })}

      <div class="commission-box">
        <strong style="display:block; font-size:0.88rem; color:var(--text);">Instant First-Purchase Commission (One-Time Per Friend)</strong>
        <p style="font-size:0.79rem; color:var(--muted); margin-top:2px;">When a friend joins via your link and buys their first credit pack, you earn instant credits:</p>
        <div class="commission-grid-5">
          <div class="comm-pill">
            <span>₹50 Starter</span>
            <strong>+3 CR</strong>
          </div>
          <div class="comm-pill">
            <span>₹150 Seller Pro</span>
            <strong>+5 CR</strong>
          </div>
          <div class="comm-pill">
            <span>₹300 Catalog Pro</span>
            <strong>+7 CR</strong>
          </div>
          <div class="comm-pill">
            <span>₹600 Brand Studio</span>
            <strong>+12 CR</strong>
          </div>
          <div class="comm-pill">
            <span>₹1,000 Wholesale</span>
            <strong>+20 CR</strong>
          </div>
        </div>
      </div>

      <div style="margin-top:14px;">
        <strong style="font-size:0.84rem; color:var(--text);">Reward Activity</strong>
        <div style="border:1px solid var(--border); border-radius:12px; margin-top:6px; background:#fff;">
          ${historyHtml}
        </div>
      </div>
    </div>

    <div id="achTabPanel" style="display:none;">
      <p style="font-size:0.81rem; color:var(--muted); margin-bottom:10px;">Complete one-time milestones below and tap <strong>Collect</strong> to add bonus credits directly to your wallet:</p>

      ${renderMilestoneCard({
        id: "ach_share_10",
        badge: "ACHIEVEMENT 1 • SOCIAL OUTREACH",
        title: "Share ToolsSphere Link with 10 People",
        desc: "Share your referral link with 10 fellow sellers via Copy Link or WhatsApp to unlock this one-time reward.",
        current: ref.shareCount,
        target: 10,
        credits: 2,
        collected: ref.collected
      })}

      <div style="margin-top:12px; margin-bottom:6px;">
        <strong style="font-size:0.85rem; color:var(--text);">Achievement 2 • Verified Community Builder (3 Tiers)</strong>
      </div>

      ${renderMilestoneCard({
        id: "ach_login_30",
        badge: "ACHIEVEMENT 2 • TIER 1",
        title: "30 Verified User Logins via Your Link",
        desc: "Bring 30 verified sellers to ToolsSphere using your referral link.",
        current: ref.verifiedSignups,
        target: 30,
        credits: 8,
        collected: ref.collected
      })}

      ${renderMilestoneCard({
        id: "ach_login_50",
        badge: "ACHIEVEMENT 2 • TIER 2",
        title: "50 Verified User Logins via Your Link",
        desc: "Bring 50 verified sellers to ToolsSphere using your referral link.",
        current: ref.verifiedSignups,
        target: 50,
        credits: 15,
        collected: ref.collected
      })}

      ${renderMilestoneCard({
        id: "ach_login_100",
        badge: "ACHIEVEMENT 2 • TIER 3",
        title: "100 Verified User Logins via Your Link",
        desc: "Bring 100 verified sellers to ToolsSphere using your referral link.",
        current: ref.verifiedSignups,
        target: 100,
        credits: 30,
        collected: ref.collected
      })}
    </div>
  `;
}

// ================= CASHFREE PAYMENT SDK & VERIFICATION =================

function loadCashfreeSDK() {
  return new Promise((resolve, reject) => {
    if (window.Cashfree) return resolve(window.Cashfree);
    const s = document.createElement("script");
    s.src = "https://sdk.cashfree.com/js/v3/cashfree.js";
    s.onload = () => resolve(window.Cashfree);
    s.onerror = () => reject(new Error("Unable to load Cashfree payment SDK. Please check your internet connection."));
    document.head.appendChild(s);
  });
}

let verifyingOrderSet = new Set();

window.verifyCashfreeOrder = async function (orderId, retryAttempt = 0) {
  if (!orderId) return false;
  const claimed = JSON.parse(localStorage.getItem("sellpix_claimed_orders") || "[]");
  if (claimed.includes(orderId)) {
    localStorage.removeItem("sellpix_pending_order_id");
    return true;
  }
  if (verifyingOrderSet.has(orderId)) return false;
  verifyingOrderSet.add(orderId);
  window.__spVerifying++;

  try {
    if (retryAttempt === 0) toast("Verifying your payment...");
    const res = await fetch(`${window.SELLPIX_WORKER_URL}/verify-payment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        order_id: orderId,
        customer_email: getUser()?.email || "",
        sessionToken: localStorage.getItem("sellpix_session_token") || "",
        referredBy: localStorage.getItem("sellpix_referred_by") || "",
        localCredits: getCredits()
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || "Unable to verify payment.");
    }

    if (data.paid && data.credits > 0) {
      const latestClaimed = JSON.parse(localStorage.getItem("sellpix_claimed_orders") || "[]");
      if (!latestClaimed.includes(orderId)) {
        latestClaimed.push(orderId);
        localStorage.setItem("sellpix_claimed_orders", JSON.stringify(latestClaimed.slice(-50)));
      }
      localStorage.removeItem("sellpix_pending_order_id");

      const curSym = data.currency === "USD" ? "$" : (data.currency === "EUR" ? "€" : (data.currency === "GBP" ? "£" : (data.currency && data.currency !== "INR" ? data.currency + " " : "₹")));
      const paidDisplay = `${curSym}${data.amount}`;

      if (Array.isArray(data.orders) && data.orders.length > 0) {
        localStorage.setItem("sellpix_orders", JSON.stringify(data.orders.slice(0, 20)));
      } else {
        const orders = getOrders();
        if (!orders.some(o => o && o.order_id === orderId)) {
          orders.unshift({
            order_id: orderId,
            amount: data.amount,
            currency: data.currency || "INR",
            paidDisplay,
            credits: Number(data.credits),
            date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit" })
          });
          localStorage.setItem("sellpix_orders", JSON.stringify(orders.slice(0, 20)));
        }
      }

      const addedCr = Number(data.credits) || 0;
      const prevCr = getCredits();
      // Server balance is authoritative whenever the buyer has a cloud wallet; guests (no account) get it added locally.
      const hasServerBalance = typeof data.totalCredits === "number" && Number.isFinite(data.totalCredits);
      const nextCr = hasServerBalance ? data.totalCredits : (prevCr + addedCr);
      setCredits(nextCr, false);
      if (!hasServerBalance && getUser()) {
        // Logged-in but server could not map the order to a wallet: ask the server to attach it on the next sync.
        setTimeout(() => syncUserWalletToServer("pull"), 1500);
      }

      updateNavbarAccount();
      closePricing();
      if (typeof renderAuthModalBody === "function" && document.getElementById("authModal")?.style.display === "flex") {
        renderAuthModalBody();
      }
      toast(`Payment Successful! +${data.credits} Credits (${paidDisplay}) added to your wallet.`);
      return true;
    }

    // If Cashfree still says ACTIVE / PENDING right after UPI redirect, retry automatically up to 6 times (every 2s)
    if (retryAttempt < 6 && (!data.status || data.status === "ACTIVE" || data.status === "PENDING")) {
      setTimeout(() => { verifyCashfreeOrder(orderId, retryAttempt + 1); }, 2000);
      return false;
    }

    if (data.status && data.status !== "PAID") {
      localStorage.removeItem("sellpix_pending_order_id");
      toast("Payment status: " + data.status + ". If your amount was debited, please refresh in a moment.");
    }
    return false;
  } catch (err) {
    toast("Payment verification error: " + err.message);
    return false;
  } finally {
    verifyingOrderSet.delete(orderId);
    window.__spVerifying = Math.max(0, (window.__spVerifying || 1) - 1);
  }
};

window.calcCustomPackQuote = function (rawAmt) {
  let amt = parseFloat(rawAmt);
  if (!Number.isFinite(amt)) amt = 50;
  const clamped = Math.min(5000, Math.max(5, Math.round(amt * 100) / 100));
  const credits = Math.max(5, Math.floor(clamped * 1.15));
  const fee = Math.round((clamped * 0.02) * 100) / 100;
  const totalPayable = Math.round((clamped + fee) * 100) / 100;
  return { baseAmount: clamped, credits, fee, totalPayable };
};

window.updateCustomPackPreview = function (prefix = "modal") {
  const inp = document.getElementById(`${prefix}CustomAmtInput`);
  const crEl = document.getElementById(`${prefix}CustomCreditsOut`);
  const feeEl = document.getElementById(`${prefix}CustomFeeOut`);
  const totEl = document.getElementById(`${prefix}CustomTotalOut`);
  const btnEl = document.getElementById(`${prefix}CustomBuyBtn`);
  if (!inp) return;

  const q = calcCustomPackQuote(inp.value);
  if (crEl) crEl.innerText = `${q.credits} Credits`;
  if (feeEl) feeEl.innerText = `₹${q.fee.toFixed(2)}`;
  if (totEl) totEl.innerText = `₹${q.totalPayable.toFixed(2)}`;
  if (btnEl) btnEl.innerText = `Pay ₹${q.totalPayable.toFixed(2)} for ${q.credits} Credits`;
};

window.buildCustomPackCardHtml = function (prefix = "modal", defaultAmt = 50) {
  const q = calcCustomPackQuote(defaultAmt);
  return `
    <div id="${prefix}CustomPackBox" style="background:linear-gradient(180deg, #ffffff, #f8faff); border:1.5px solid #c7d2fe; border-radius:16px; padding:18px; margin-top:14px;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
        <div>
          <span class="badge badge-paid">CUSTOM PAY-AS-YOU-GO • NO EXPIRY</span>
          <strong style="display:block; font-size:1rem; color:var(--text); margin-top:4px;">Custom Credit Top-Up (₹5 – ₹5,000)</strong>
          <span style="font-size:0.78rem; color:var(--muted);"><strong>Pay As You Go • No Expiry</strong> • 2% Cashfree platform fee added at checkout</span>
        </div>
      </div>
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap:12px; align-items:end;">
        <div>
          <label for="${prefix}CustomAmtInput" style="display:block; font-size:0.78rem; font-weight:700; color:var(--text); margin-bottom:4px;">Enter Amount (₹5 – ₹5,000)</label>
          <input type="number" id="${prefix}CustomAmtInput" class="form-input" min="5" max="5000" step="1" value="${q.baseAmount}" oninput="updateCustomPackPreview('${prefix}')" style="font-weight:700;" />
        </div>
        <div style="background:#eef2ff; padding:9px 12px; border-radius:10px; font-size:0.8rem;">
          <span style="color:#475569;">Credits (No Expiry):</span>
          <strong id="${prefix}CustomCreditsOut" style="display:block; font-size:1rem; color:#3730a3;">${q.credits} Credits</strong>
        </div>
        <div style="background:#f8fafc; border:1px solid var(--border); padding:9px 12px; border-radius:10px; font-size:0.8rem;">
          <span style="color:#475569;">2% Platform Fee: <strong id="${prefix}CustomFeeOut">₹${q.fee.toFixed(2)}</strong></span>
          <strong style="display:block; font-size:0.95rem; color:#0f172a;">Total Pay: <span id="${prefix}CustomTotalOut">₹${q.totalPayable.toFixed(2)}</span></strong>
        </div>
        <div>
          <button type="button" class="btn btn-sm" id="${prefix}CustomBuyBtn" style="width:100%; padding:11px 12px;" onclick="buyPack('custom_pack', { customAmount: document.getElementById('${prefix}CustomAmtInput').value })">Pay ₹${q.totalPayable.toFixed(2)} for ${q.credits} Credits</button>
        </div>
      </div>
    </div>
  `;
};

window.buyPack = async function (packIdOrCredits, legacyPriceOrOpts) {
  let packId = typeof packIdOrCredits === "string" ? packIdOrCredits : "";
  let customAmount = null;
  if (packId === "custom_pack") {
    const rawCust = typeof legacyPriceOrOpts === "object" && legacyPriceOrOpts ? legacyPriceOrOpts.customAmount : legacyPriceOrOpts;
    const q = calcCustomPackQuote(rawCust);
    if (!Number.isFinite(parseFloat(rawCust)) || parseFloat(rawCust) < 5 || parseFloat(rawCust) > 5000) {
      return toast("Please enter a custom amount between ₹5 and ₹5,000.");
    }
    customAmount = q.baseAmount;
  } else if (!packId) {
    const packMap = {
      50: "starter_50",
      150: "seller_pro_150",
      300: "catalog_pro_300",
      600: "brand_studio_600",
      1000: "wholesale_1000"
    };
    packId = packMap[legacyPriceOrOpts] || "starter_50";
  }
  const user = getUser();
  const countryCode = packId === "custom_pack" ? "IN" : getSelectedCountry();

  try {
    toast("Opening secure payment checkout...");
    const orderPayload = {
      pack_id: packId,
      country: countryCode,
      customer_id: getVisitorId(),
      customer_email: user && user.email ? user.email : "",
      return_url: window.location.origin + window.location.pathname
    };
    if (customAmount !== null) {
      orderPayload.custom_amount = customAmount;
    }
    const res = await fetch(`${window.SELLPIX_WORKER_URL}/create-order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderPayload)
    });
    const order = await res.json();
    if (!res.ok || !order.payment_session_id) {
      throw new Error(order.error || "Unable to create payment order.");
    }

    localStorage.setItem("sellpix_pending_order_id", order.order_id);

    const CashfreeFn = await loadCashfreeSDK();
    const cashfree = CashfreeFn({ mode: window.CASHFREE_MODE || "production" });
    closePricing();

    const result = await cashfree.checkout({
      paymentSessionId: order.payment_session_id,
      redirectTarget: "_modal"
    });

    if (result && result.error) {
      toast(result.error.message || "Payment was cancelled or failed.");
      return;
    }

    await verifyCashfreeOrder(order.order_id, 0);
  } catch (err) {
    toast("Checkout Error: " + err.message);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  setCredits(getCredits(), false);
  updateNavbarAccount();

  try {
    const uParams = new URLSearchParams(window.location.search || "");
    const qOrderId = (uParams.get("order_id") || "").trim();
    const pendingOrderId = (localStorage.getItem("sellpix_pending_order_id") || "").trim();
    const orderToVerify = (qOrderId && qOrderId.startsWith("TS_") || qOrderId.startsWith("SP_")) ? qOrderId : ((pendingOrderId && pendingOrderId.startsWith("TS_") || qOrderId.startsWith("SP_")) ? pendingOrderId : "");
    if (orderToVerify) {
      verifyCashfreeOrder(orderToVerify, 0);
      if (qOrderId && window.history && window.history.replaceState) {
        uParams.delete("order_id");
        const nextUrl = window.location.pathname + (uParams.toString() ? "?" + uParams.toString() : "");
        window.history.replaceState({}, "", nextUrl);
      }
    }
  } catch (_) {}
  if (getUser()) {
    syncUserWalletToServer("pull");
  }
  window.addEventListener("focus", () => {
    if (getUser()) syncUserWalletToServer("pull");
  });
  setInterval(() => {
    if (document.visibilityState === "visible" && getUser()) {
      syncUserWalletToServer("pull");
    }
  }, 15000);



  // If user has not manually chosen a country yet, refine via server IP country detection
  if (!localStorage.getItem("sellpix_country") && !localStorage.getItem("sellpix_country_manual")) {
    fetchAuthConfig().then(cfg => {
      if (cfg && cfg.detectedCountry && window.SELLPIX_COUNTRIES[cfg.detectedCountry]) {
        localStorage.setItem("sellpix_country", cfg.detectedCountry);
        refreshAllCountryPricingUI();
      }
    }).catch(() => {});
  }

  const params = new URLSearchParams(window.location.search);

  // Capture ?ref=SPXXXXXX referral code on arrival
  const incomingRef = (params.get("ref") || "").trim().toUpperCase();
  if (/^SP[A-F0-9]{6}$/.test(incomingRef)) {
    const currentUser = getUser();
    if (!currentUser && !localStorage.getItem("sellpix_referred_by")) {
      localStorage.setItem("sellpix_referred_by", incomingRef);
      toast("Referral invite applied! Sign in to unlock your welcome credits.");
    }
    params.delete("ref");
    const cleanRefUrl = window.location.pathname + (params.toString() ? "?" + params.toString() : "");
    window.history.replaceState({}, "", cleanRefUrl);
  }

  if (!document.getElementById("pricingModal")) {
    document.body.insertAdjacentHTML("beforeend", `
      <div class="modal" id="pricingModal" role="dialog" aria-modal="true" aria-labelledby="pmTitle">
        <div class="modal-box" style="max-width:1020px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
            <div>
              <h2 id="pmTitle" style="font-size:1.25rem;">ToolsSphere Universal Credit Packs (5 Plans)</h2>
              <p id="pmSubtitle" style="color:#64748b; font-size:0.86rem;">One unified wallet works across all ToolsSphere tools • 30 Days Validity</p>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              <select class="form-input sellpix-country-select" style="padding:7px 10px; font-size:0.82rem; min-width:190px;" onchange="setSelectedCountry(this.value)">
                ${buildCountryOptionsHtml(getSelectedCountry())}
              </select>
              <button class="btn btn-outline btn-sm" onclick="closePricing()" aria-label="Close">✕</button>
            </div>
          </div>
          <div class="grid-5" id="pricingModalGrid" style="margin-top:18px;"></div>
        </div>
      </div>`);
    const m = document.getElementById("pricingModal");
    m.addEventListener("click", e => { if (e.target === m) closePricing(); });
  }

  refreshAllCountryPricingUI();

  if (!document.getElementById("authModal")) {
    document.body.insertAdjacentHTML("beforeend", `
      <div class="modal" id="authModal" role="dialog" aria-modal="true" aria-labelledby="amTitle">
        <div class="modal-box" style="max-width:460px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
            <div>
              <h2 id="amTitle" style="font-size:1.2rem;">ToolsSphere Verified Account</h2>
              <p style="color:#64748b; font-size:0.83rem;">Verified Google or Email login • Protects your credits</p>
            </div>
            <button class="btn btn-outline btn-sm" onclick="closeAuthModal()" aria-label="Close">✕</button>
          </div>
          <div id="authModalBody"></div>
        </div>
      </div>`);
    const am = document.getElementById("authModal");
    am.addEventListener("click", e => { if (e.target === am) closeAuthModal(); });
  }

  if (!document.getElementById("referralModal")) {
    document.body.insertAdjacentHTML("beforeend", `
      <div class="modal" id="referralModal" role="dialog" aria-modal="true" aria-labelledby="rmTitle">
        <div class="modal-box" style="max-width:560px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
            <div>
              <h2 id="rmTitle" style="font-size:1.22rem;">Refer & Earn • Achievements</h2>
              <p style="color:#64748b; font-size:0.83rem;">Invite sellers and collect one-time bonus credits</p>
            </div>
            <button class="btn btn-outline btn-sm" onclick="closeReferralModal()" aria-label="Close">✕</button>
          </div>
          <div id="referralModalBody"></div>
        </div>
      </div>`);
    const rm = document.getElementById("referralModal");
    rm.addEventListener("click", e => { if (e.target === rm) closeReferralModal(); });
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closePricing();
    closeAuthModal();
    closeReferralModal();
  }
});

// Tiny 1-Character-Sized Cute Flying Mascot (Zero-Lag GPU Transform, Non-Blocking)
(function initTinyFlyingBuddy() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function mountBuddy() {
    if (document.getElementById("sellpixTinyBuddy")) return;
    const buddy = document.createElement("div");
    buddy.id = "sellpixTinyBuddy";
    buddy.className = "tiny-flying-buddy";
    buddy.setAttribute("aria-hidden", "true");
    buddy.innerHTML = `
      <span class="buddy-wing buddy-wing-l"></span>
      <span class="buddy-wing buddy-wing-r"></span>
      <span class="buddy-core"><span class="buddy-eyes"></span></span>
    `;
    document.body.appendChild(buddy);

    let curX = Math.min(window.innerWidth - 40, Math.max(24, window.innerWidth * 0.78));
    let curY = Math.min(window.innerHeight - 60, Math.max(80, window.innerHeight * 0.24));
    buddy.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;

    function glideNext() {
      const pad = 28;
      const maxX = Math.max(pad + 20, window.innerWidth - pad);
      const maxY = Math.max(80, window.innerHeight - pad);
      const nextX = pad + Math.random() * (maxX - pad);
      const nextY = 64 + Math.random() * (maxY - 64);
      const tilt = nextX >= curX ? 12 : -12;
      const dur = (3.4 + Math.random() * 2.4).toFixed(2);

      buddy.style.transition = `transform ${dur}s cubic-bezier(0.42, 0, 0.28, 1)`;
      buddy.style.transform = `translate3d(${nextX.toFixed(1)}px, ${nextY.toFixed(1)}px, 0) rotate(${tilt}deg)`;

      curX = nextX;
      curY = nextY;
      setTimeout(glideNext, parseFloat(dur) * 1000 + 250);
    }

    setTimeout(glideNext, 900);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountBuddy);
  } else {
    mountBuddy();
  }
})();

// Global Lightbox Preview for Showcase Before/After Images
window.openZoomImage = function (src, captionText) {
  let lb = document.getElementById("sellpixZoomLightbox");
  if (!lb) {
    lb = document.createElement("div");
    lb.id = "sellpixZoomLightbox";
    lb.className = "zoom-lightbox";
    lb.innerHTML = `
      <div class="zoom-lightbox-inner" onclick="event.stopPropagation()">
        <img id="sellpixZoomImg" src="" alt="Preview" />
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:8px; padding:0 4px;">
          <strong id="sellpixZoomLabel" style="font-size:0.84rem; color:var(--text);"></strong>
          <button type="button" class="btn btn-outline btn-sm" onclick="closeZoomImage()">Close ✕</button>
        </div>
      </div>`;
    lb.addEventListener("click", closeZoomImage);
    document.body.appendChild(lb);
  }
  document.getElementById("sellpixZoomImg").src = src;
  document.getElementById("sellpixZoomLabel").innerText = captionText || "";
  lb.style.display = "flex";
};

window.closeZoomImage = function () {
  const lb = document.getElementById("sellpixZoomLightbox");
  if (lb) lb.style.display = "none";
};
