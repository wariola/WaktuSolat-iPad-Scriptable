// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-green; icon-glyph: moon;

/**
 * Waktu Solat — iPadOS / iOS Scriptable Home Screen & Lock Screen Widget
 * Standalone codebase separate from Android PrayerTimesWidget.
 * Supports all 10 themes (including Material You Dynamic, Liquid Glass, Auni Izzah [Wardah Edition],
 * Kedah FC, and Umar Pasha Dot Matrix), offline astronomical/JAKIM calculation, Hijri date,
 * 5-prayer local notifications, and Small / Medium / Large / Extra Large iPad + Lock Screen widgets.
 */

const THEME_ORDER = [
  'dynamic',
  'crimson_noir',
  'glass',
  'auni_izzah',
  'emerald',
  'umar_pasha',
  'sapphire',
  'obsidian',
  'desert',
  'andalusia'
];

const THEMES = {
  dynamic: {
    nameMs: 'Dinamik (Material You)',
    nameEn: 'Dynamic (Material You)',
    clubName: 'Dinamik (Material You)',
    useGradientHero: true,
    isMonospace: false,
    isUmarPasha: false,
    light: {
      surface: '#FCF8FF',
      border: '#DFE0EE',
      heroStart: '#435189',
      heroEnd: '#606FA8',
      heroBorder: '#606FA8',
      heroText: '#FFFFFF',
      heroSub: '#E2E4FF',
      heroGold: '#F4D8FF',
      itemBg: '#F1EFF8',
      pillBg: '#435189',
      pillText: '#FFFFFF',
      textPrimary: '#1A1B23',
      textSecondary: '#585A6C',
      textPassed: '#999BAC',
      icon: '#435189'
    },
    dark: {
      surface: '#15161E',
      border: '#333548',
      heroStart: '#344175',
      heroEnd: '#4A5991',
      heroBorder: '#4A5991',
      heroText: '#F4F5FF',
      heroSub: '#D6D9FA',
      heroGold: '#E8C5FF',
      itemBg: '#20222E',
      pillBg: '#B8C4FF',
      pillText: '#111A42',
      textPrimary: '#E8E9F4',
      textSecondary: '#B8BAD0',
      textPassed: '#6D6F82',
      icon: '#B8C4FF'
    }
  },
  crimson_noir: {
    nameMs: 'Merah & Hitam',
    nameEn: 'Crimson Noir',
    clubName: 'Manchester United',
    useGradientHero: true,
    isMonospace: false,
    isUmarPasha: false,
    light: {
      surface: '#FAF8F8',
      border: '#E4D7D8',
      heroStart: '#141416',
      heroEnd: '#8F1622',
      heroBorder: '#8F1622',
      heroText: '#FFFFFF',
      heroSub: '#E8D0D3',
      heroGold: '#FFCDD2',
      itemBg: '#F2ECEC',
      pillBg: '#B81D29',
      pillText: '#FFFFFF',
      textPrimary: '#161415',
      textSecondary: '#665558',
      textPassed: '#A89A9C',
      icon: '#B81D29'
    },
    dark: {
      surface: '#101012',
      border: '#38181D',
      heroStart: '#121215',
      heroEnd: '#6B101A',
      heroBorder: '#6B101A',
      heroText: '#FFFFFF',
      heroSub: '#D9B8BC',
      heroGold: '#FF707D',
      itemBg: '#1A1618',
      pillBg: '#DC2636',
      pillText: '#FFFFFF',
      textPrimary: '#F7F3F4',
      textSecondary: '#B39FA2',
      textPassed: '#695A5D',
      icon: '#EF4452'
    }
  },
  glass: {
    nameMs: 'Kaca Cecair',
    nameEn: 'Liquid Glass',
    clubName: 'Liquid Glass',
    useGradientHero: true,
    isMonospace: false,
    isUmarPasha: false,
    light: {
      surface: ['#EAF5FA', 0.86],
      border: ['#FFFFFF', 0.90],
      heroStart: ['#0F2636', 0.84],
      heroEnd: ['#18485C', 0.80],
      heroBorder: ['#FFFFFF', 0.36],
      heroText: '#FFFFFF',
      heroSub: '#DCEFF7',
      heroGold: '#FFE08A',
      itemBg: ['#FFFFFF', 0.62],
      pillBg: ['#0F2636', 0.90],
      pillText: '#FFFFFF',
      textPrimary: '#0E1F2A',
      textSecondary: '#2C4657',
      textPassed: '#5F7785',
      icon: '#0F2636'
    },
    dark: {
      surface: ['#101C26', 0.84],
      border: ['#FFFFFF', 0.26],
      heroStart: ['#1C3040', 0.82],
      heroEnd: ['#132330', 0.78],
      heroBorder: ['#FFFFFF', 0.24],
      heroText: '#FFFFFF',
      heroSub: '#D6E6F2',
      heroGold: '#FDE08D',
      itemBg: ['#FFFFFF', 0.12],
      pillBg: ['#FDE08D', 0.94],
      pillText: '#111820',
      textPrimary: '#F8FBFF',
      textSecondary: '#CBD9E6',
      textPassed: '#7D92A6',
      icon: '#FDE08D'
    }
  },
  auni_izzah: {
    nameMs: 'Auni Izzah',
    nameEn: 'Auni Izzah',
    clubName: 'Auni Izzah',
    useGradientHero: true,
    isMonospace: false,
    isUmarPasha: false,
    light: {
      surface: '#FDF7F9',
      border: '#F0D5DF',
      heroStart: '#AD2E5E',
      heroEnd: '#D95384',
      heroBorder: '#D95384',
      heroText: '#FFFFFF',
      heroSub: '#FCE4ED',
      heroGold: '#FFE5A3',
      itemBg: '#F8E8EE',
      pillBg: '#B83264',
      pillText: '#FFFFFF',
      textPrimary: '#2B111C',
      textSecondary: '#7A485B',
      textPassed: '#B68E9E',
      icon: '#B83264'
    },
    dark: {
      surface: '#1B1116',
      border: '#3B232F',
      heroStart: '#7E1F46',
      heroEnd: '#B83B6B',
      heroBorder: '#B83B6B',
      heroText: '#FFF5F9',
      heroSub: '#F5C7DA',
      heroGold: '#FFE2A8',
      itemBg: '#271820',
      pillBg: '#EB6B9B',
      pillText: '#240913',
      textPrimary: '#FCEEF3',
      textSecondary: '#C99CAE',
      textPassed: '#7A5766',
      icon: '#F48CB2'
    }
  },
  emerald: {
    nameMs: 'Zamrud & Emas',
    nameEn: 'Emerald & Gold',
    clubName: 'Kedah FC',
    useGradientHero: true,
    isMonospace: false,
    isUmarPasha: false,
    light: {
      surface: '#F8FBF9',
      border: '#D9E6DF',
      heroStart: '#0E5A45',
      heroEnd: '#16785C',
      heroBorder: '#16785C',
      heroText: '#FFFFFF',
      heroSub: '#D7EFE7',
      heroGold: '#F5D587',
      itemBg: '#EDF4F0',
      pillBg: '#0E5A45',
      pillText: '#FFFFFF',
      textPrimary: '#11231D',
      textSecondary: '#4C665C',
      textPassed: '#8FA39B',
      icon: '#0E5A45'
    },
    dark: {
      surface: '#101C18',
      border: '#20362E',
      heroStart: '#124D3C',
      heroEnd: '#1A6952',
      heroBorder: '#1A6952',
      heroText: '#F6FBF9',
      heroSub: '#BEE4D6',
      heroGold: '#F5D587',
      itemBg: '#182A23',
      pillBg: '#2CA67E',
      pillText: '#081913',
      textPrimary: '#ECF5F1',
      textSecondary: '#9EB8AE',
      textPassed: '#5C736B',
      icon: '#6ED4B3'
    }
  },
  umar_pasha: {
    nameMs: 'Umar Pasha',
    nameEn: 'Umar Pasha',
    clubName: 'Umar Pasha',
    useGradientHero: false,
    isMonospace: true,
    isUmarPasha: true,
    light: {
      surface: '#FFFFFF',
      border: '#D8D8D8',
      heroStart: '#F4F4F4',
      heroEnd: '#F4F4F4',
      heroBorder: '#DCDCDC',
      heroText: '#000000',
      heroSub: '#666666',
      heroGold: '#000000',
      itemBg: '#F4F4F4',
      pillBg: '#D71921',
      pillText: '#FFFFFF',
      textPrimary: '#000000',
      textSecondary: '#6E7070',
      textPassed: '#B1B3B3',
      icon: '#000000'
    },
    dark: {
      surface: '#0A0A0A',
      border: '#262626',
      heroStart: '#141414',
      heroEnd: '#141414',
      heroBorder: '#2C2C2C',
      heroText: '#FFFFFF',
      heroSub: '#B1B3B3',
      heroGold: '#FFFFFF',
      itemBg: '#141414',
      pillBg: '#D71921',
      pillText: '#FFFFFF',
      textPrimary: '#FFFFFF',
      textSecondary: '#B1B3B3',
      textPassed: '#555757',
      icon: '#FFFFFF'
    }
  },
  sapphire: {
    nameMs: 'Nilam Malam',
    nameEn: 'Midnight Sapphire',
    clubName: 'Chelsea',
    useGradientHero: true,
    isMonospace: false,
    isUmarPasha: false,
    light: {
      surface: '#F7F9FC',
      border: '#D7E1F0',
      heroStart: '#1B3B6F',
      heroEnd: '#285399',
      heroBorder: '#285399',
      heroText: '#FFFFFF',
      heroSub: '#D6E4F8',
      heroGold: '#F2C97D',
      itemBg: '#EBF1FA',
      pillBg: '#1B3B6F',
      pillText: '#FFFFFF',
      textPrimary: '#101E36',
      textSecondary: '#4A5F80',
      textPassed: '#8F9FB8',
      icon: '#1B3B6F'
    },
    dark: {
      surface: '#0F1624',
      border: '#21304C',
      heroStart: '#173361',
      heroEnd: '#244A88',
      heroBorder: '#244A88',
      heroText: '#F5F8FD',
      heroSub: '#BDD3F5',
      heroGold: '#F2C97D',
      itemBg: '#172236',
      pillBg: '#4A82D9',
      pillText: '#081224',
      textPrimary: '#EBF1FA',
      textSecondary: '#9BB0CF',
      textPassed: '#5A6D8C',
      icon: '#7AA8F0'
    }
  },
  obsidian: {
    nameMs: 'Kaabah & Emas',
    nameEn: 'Obsidian & Gold',
    clubName: 'Borussia Dortmund',
    useGradientHero: true,
    isMonospace: false,
    isUmarPasha: false,
    light: {
      surface: '#FAF9F6',
      border: '#E4DFD3',
      heroStart: '#1C1C1E',
      heroEnd: '#33312E',
      heroBorder: '#33312E',
      heroText: '#FFFFFF',
      heroSub: '#DED8C8',
      heroGold: '#E8C563',
      itemBg: '#F1EFE9',
      pillBg: '#1C1C1E',
      pillText: '#F5D587',
      textPrimary: '#1A1917',
      textSecondary: '#615C52',
      textPassed: '#A39D91',
      icon: '#8A6D22'
    },
    dark: {
      surface: '#121214',
      border: '#2A2824',
      heroStart: '#1D1C1A',
      heroEnd: '#2E2A22',
      heroBorder: '#2E2A22',
      heroText: '#FAF7F0',
      heroSub: '#D1C7B2',
      heroGold: '#E5BE56',
      itemBg: '#1C1C1F',
      pillBg: '#D4AF37',
      pillText: '#14120B',
      textPrimary: '#F5F3ED',
      textSecondary: '#ABA496',
      textPassed: '#666158',
      icon: '#E5BE56'
    }
  },
  desert: {
    nameMs: 'Pasir & Gangsa',
    nameEn: 'Warm Desert Sand',
    clubName: 'AS Roma',
    useGradientHero: true,
    isMonospace: false,
    isUmarPasha: false,
    light: {
      surface: '#FCF9F5',
      border: '#EADFD2',
      heroStart: '#8C4A27',
      heroEnd: '#B06237',
      heroBorder: '#B06237',
      heroText: '#FFFFFF',
      heroSub: '#F7E1CC',
      heroGold: '#FFE09E',
      itemBg: '#F5EDE4',
      pillBg: '#8C4A27',
      pillText: '#FFFFFF',
      textPrimary: '#2B1B12',
      textSecondary: '#735342',
      textPassed: '#AE9486',
      icon: '#8C4A27'
    },
    dark: {
      surface: '#1D1511',
      border: '#382820',
      heroStart: '#6E391D',
      heroEnd: '#94502B',
      heroBorder: '#94502B',
      heroText: '#FFF8F2',
      heroSub: '#EBCFB8',
      heroGold: '#F5CE82',
      itemBg: '#291E18',
      pillBg: '#D98A4E',
      pillText: '#1E1109',
      textPrimary: '#F7EFE8',
      textSecondary: '#BFA797',
      textPassed: '#736055',
      icon: '#E8A46B'
    }
  },
  andalusia: {
    nameMs: 'Turquoise Andalusia',
    nameEn: 'Andalusian Teal',
    clubName: 'Manchester City',
    useGradientHero: true,
    isMonospace: false,
    isUmarPasha: false,
    light: {
      surface: '#F6FBFB',
      border: '#D3E8E8',
      heroStart: '#0D5C63',
      heroEnd: '#157A83',
      heroBorder: '#157A83',
      heroText: '#FFFFFF',
      heroSub: '#D1F0F2',
      heroGold: '#A8E6CF',
      itemBg: '#E9F4F5',
      pillBg: '#0D5C63',
      pillText: '#FFFFFF',
      textPrimary: '#0E2629',
      textSecondary: '#476A6E',
      textPassed: '#8BA6A9',
      icon: '#0D5C63'
    },
    dark: {
      surface: '#0E1C1E',
      border: '#1E393D',
      heroStart: '#0D4C52',
      heroEnd: '#166D75',
      heroBorder: '#166D75',
      heroText: '#F2FBFB',
      heroSub: '#B6E5E8',
      heroGold: '#A8E6CF',
      itemBg: '#162B2E',
      pillBg: '#32B3B8',
      pillText: '#071B1C',
      textPrimary: '#E8F6F7',
      textSecondary: '#98BCC0',
      textPassed: '#557376',
      icon: '#68D4D8'
    }
  }
};

const METHODS = {
  JAKIM: {
    short: 'JAKIM',
    labelMs: 'JAKIM (Malaysia)',
    labelEn: 'JAKIM (Malaysia)',
    fajr: 18.0,
    ishaAngle: 18.0,
    ishaMins: null,
    offsets: { fajr: 2, sunrise: -1, dhuhr: 2, asr: 2, maghrib: 2, isha: 2 }
  },
  SINGAPORE: {
    short: 'MUIS',
    labelMs: 'MUIS (Singapura)',
    labelEn: 'MUIS (Singapore)',
    fajr: 20.0,
    ishaAngle: 18.0,
    ishaMins: null
  },
  MWL: {
    short: 'MWL',
    labelMs: 'Muslim World League',
    labelEn: 'Muslim World League',
    fajr: 18.0,
    ishaAngle: 17.0,
    ishaMins: null
  },
  ISNA: {
    short: 'ISNA',
    labelMs: 'ISNA (Amerika Utara)',
    labelEn: 'ISNA (North America)',
    fajr: 15.0,
    ishaAngle: 15.0,
    ishaMins: null
  },
  EGYPT: {
    short: 'Egypt',
    labelMs: 'Egyptian General Authority',
    labelEn: 'Egyptian General Authority',
    fajr: 19.5,
    ishaAngle: 17.5,
    ishaMins: null
  },
  MAKKAH: {
    short: 'Makkah',
    labelMs: 'Umm al-Qura (Makkah)',
    labelEn: 'Umm al-Qura (Makkah)',
    fajr: 18.5,
    ishaAngle: null,
    ishaMins: 90
  },
  KARACHI: {
    short: 'Karachi',
    labelMs: 'Univ. Sains Islam Karachi',
    labelEn: 'Univ. of Islamic Sciences Karachi',
    fajr: 18.0,
    ishaAngle: 18.0,
    ishaMins: null
  },
  TURKEY: {
    short: 'Diyanet',
    labelMs: 'Diyanet (Turki)',
    labelEn: 'Diyanet (Turkey)',
    fajr: 18.0,
    ishaAngle: 17.0,
    ishaMins: null
  }
};

const CITIES = {
  kl: { name: 'Kuala Lumpur, MY', lat: 3.1390, lon: 101.6869, tz: 8, method: 'JAKIM' },
  nilai: { name: 'Nilai, MY', lat: 2.8400, lon: 101.8300, tz: 8, method: 'JAKIM' },
  jb: { name: 'Johor Bahru, MY', lat: 1.4927, lon: 103.7414, tz: 8, method: 'JAKIM' },
  kk: { name: 'Kota Kinabalu, MY', lat: 5.9804, lon: 116.0735, tz: 8, method: 'JAKIM' },
  singapore: { name: 'Singapura, SG', lat: 1.3521, lon: 103.8198, tz: 8, method: 'SINGAPORE' },
  makkah: { name: 'Makkah, SA', lat: 21.4225, lon: 39.8262, tz: 3, method: 'MAKKAH' },
  london: { name: 'London, GB', lat: 51.5074, lon: -0.1278, tz: 0, method: 'MWL' },
  nyc: { name: 'New York, US', lat: 40.7128, lon: -74.0060, tz: -5, method: 'ISNA' }
};

const I18N = {
  ms: {
    appTitle: 'Waktu Solat',
    nextHeader: 'WAKTU SETERUSNYA',
    nextShort: 'Seterusnya',
    tomorrow: 'Esok',
    todayTitle: 'Waktu Solat Hari Ini',
    prayers: [
      { key: 'fajr', label: 'Subuh', short: 'Subuh', fard: true },
      { key: 'sunrise', label: 'Syuruk', short: 'Syuruk', fard: false },
      { key: 'dhuhr', label: 'Zohor', short: 'Zohor', fard: true },
      { key: 'asr', label: 'Asar', short: 'Asar', fard: true },
      { key: 'maghrib', label: 'Maghrib', short: 'Maghr', fard: true },
      { key: 'isha', label: 'Isyak', short: 'Isyak', fard: true }
    ],
    hijriMonths: [
      'Muharam', 'Safar', 'Rabiulawal', 'Rabiulakhir',
      'Jamadilawal', 'Jamadilakhir', 'Rejab', 'Syaaban',
      'Ramadan', 'Syawal', 'Zulkaedah', 'Zulhijjah'
    ],
    hijriEra: 'H',
    locale: 'ms-MY',
    cdPrefix: 'dlm',
    cdHour: 'j',
    notifTitle: p => `Masuk Waktu ${p}`,
    notifBody: (p, t, loc) => `Waktu ${p} telah masuk (${t}) • ${loc}`,
    testTitle: 'Ujian Notifikasi — Waktu Solat',
    testBody: ed => `Notifikasi waktu solat aktif (${ed}).`,
    shafi: "Syafi'i (Standard)",
    hanafi: 'Hanafi'
  },
  en: {
    appTitle: 'Prayer Times',
    nextHeader: 'NEXT PRAYER',
    nextShort: 'Next',
    tomorrow: 'Tomorrow',
    todayTitle: "Today's Prayer Times",
    prayers: [
      { key: 'fajr', label: 'Fajr', short: 'Fajr', fard: true },
      { key: 'sunrise', label: 'Sunrise', short: 'Rise', fard: false },
      { key: 'dhuhr', label: 'Dhuhr', short: 'Dhuhr', fard: true },
      { key: 'asr', label: 'Asr', short: 'Asr', fard: true },
      { key: 'maghrib', label: 'Maghrib', short: 'Maghr', fard: true },
      { key: 'isha', label: 'Isha', short: 'Isha', fard: true }
    ],
    hijriMonths: [
      'Muharram', 'Safar', "Rabi' I", "Rabi' II",
      'Jumada I', 'Jumada II', 'Rajab', "Sha'ban",
      'Ramadan', 'Shawwal', "Dhu al-Qi'dah", 'Dhu al-Hijjah'
    ],
    hijriEra: 'AH',
    locale: 'en-US',
    cdPrefix: 'in',
    cdHour: 'h',
    notifTitle: p => `${p} Prayer Time`,
    notifBody: (p, t, loc) => `It is now time for ${p} (${t}) • ${loc}`,
    testTitle: 'Notification Test — Prayer Times',
    testBody: ed => `Prayer notifications are active (${ed}).`,
    shafi: "Shafi'i (Standard)",
    hanafi: 'Hanafi'
  }
};

const DEFAULT_CONFIG = {
  theme: 'emerald',
  language: 'ms',
  useClubNames: true,
  cityKey: 'kl',
  cityName: 'Kuala Lumpur, MY',
  lat: 3.1390,
  lon: 101.6869,
  tz: 8,
  method: 'JAKIM',
  asrFactor: 1,
  use24Hour: false,
  notificationsEnabled: false
};

// --- Helper functions: Theme, Labels, Colors ---

function resolveThemeKey(rawKey, fallbackKey = 'emerald') {
  if (typeof rawKey === 'string') {
    const cleaned = rawKey.trim().toLowerCase();
    if (THEMES[cleaned]) return cleaned;
  }
  return THEMES[fallbackKey] ? fallbackKey : 'emerald';
}

function getEditionName(themeKey) {
  return resolveThemeKey(themeKey) === 'auni_izzah' ? 'Wardah Edition' : 'Iwani Edition';
}

function getThemeLabel(themeKey, lang = 'ms', useClubNames = true) {
  const pal = THEMES[resolveThemeKey(themeKey)];
  if (useClubNames) return pal.clubName;
  return lang === 'en' ? pal.nameEn : pal.nameMs;
}

function toScriptableColor(spec) {
  if (Array.isArray(spec)) return new Color(spec[0], spec[1]);
  return new Color(spec);
}

function dynColor(lightSpec, darkSpec) {
  return Color.dynamic(toScriptableColor(lightSpec), toScriptableColor(darkSpec));
}

function isDarkMode() {
  try {
    if (typeof Device !== 'undefined' && typeof Device.isUsingDarkAppearance === 'function') {
      return Device.isUsingDarkAppearance();
    }
  } catch (_) {
    // Fall back to dark defaults
  }
  return true;
}

function specHexOnly(spec) {
  return Array.isArray(spec) ? spec[0] : spec;
}

// --- 5x7 Dot-Matrix Font Engine (Umar Pasha) ---

const DOT_ROWS = 7;
const DOT_CHAR_GAP = 1;
const SPACE_GLYPH = ['..', '..', '..', '..', '..', '..', '..'];

const DOT_GLYPHS = {
  '0': ['.###.', '#...#', '#..##', '#.#.#', '##..#', '#...#', '.###.'],
  '1': ['..#..', '.###.', '..#..', '..#..', '..#..', '..#..', '.###.'],
  '2': ['.###.', '#...#', '....#', '..##.', '.#...', '#....', '#####'],
  '3': ['.###.', '#...#', '....#', '..##.', '....#', '#...#', '.###.'],
  '4': ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'],
  '5': ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
  '6': ['.###.', '#....', '####.', '#...#', '#...#', '#...#', '.###.'],
  '7': ['#####', '....#', '...#.', '..#..', '.#...', '.#...', '.#...'],
  '8': ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
  '9': ['.###.', '#...#', '#...#', '.####', '....#', '...#.', '.##..'],
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  B: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'],
  C: ['.####', '#....', '#....', '#....', '#....', '#....', '.####'],
  D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
  F: ['#####', '#....', '#....', '####.', '#....', '#....', '#....'],
  G: ['.####', '#....', '#....', '#..##', '#...#', '#...#', '.###.'],
  H: ['#...#', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  I: ['.###.', '..#..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  J: ['..###', '...#.', '...#.', '...#.', '#..#.', '#..#.', '.##..'],
  K: ['#...#', '#..#.', '#.#..', '##...', '#.#..', '#..#.', '#...#'],
  L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
  M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'],
  N: ['#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#', '#...#'],
  O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  Q: ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'],
  R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  V: ['#...#', '#...#', '#...#', '#...#', '#...#', '.#.#.', '..#..'],
  W: ['#...#', '#...#', '#...#', '#.#.#', '#.#.#', '##.##', '#...#'],
  X: ['#...#', '#...#', '.#.#.', '..#..', '.#.#.', '#...#', '#...#'],
  Y: ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'],
  Z: ['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'],
  ':': ['..', '..', '.#', '..', '.#', '..', '..'],
  '.': ['..', '..', '..', '..', '..', '..', '.#'],
  '-': ['....', '....', '....', '####', '....', '....', '....'],
  ' ': SPACE_GLYPH
};

function dotGlyphFor(ch) {
  const key = String(ch || ' ').toUpperCase();
  return DOT_GLYPHS[key] || SPACE_GLYPH;
}

function measureDotColumns(text) {
  const str = String(text || '');
  if (!str.length) return 1;
  let cols = 0;
  for (let i = 0; i < str.length; i++) {
    cols += dotGlyphFor(str[i])[0].length;
    if (i < str.length - 1) cols += DOT_CHAR_GAP;
  }
  return Math.max(1, cols);
}

function renderDotMatrixImage(text, hexColor, heightPt) {
  const upper = String(text || '').toUpperCase();
  const totalCols = measureDotColumns(upper);
  const h = heightPt || 20;
  const cell = h / DOT_ROWS;
  const w = Math.max(1, Math.ceil(totalCols * cell));
  const ctx = new DrawContext();
  ctx.size = new Size(w, h);
  ctx.opaque = false;
  ctx.respectScreenScale = true;
  ctx.setFillColor(new Color(hexColor));
  const diam = cell * 0.80;
  const inset = cell * 0.10;
  let colX = 0;
  for (let i = 0; i < upper.length; i++) {
    const glyph = dotGlyphFor(upper[i]);
    const gCols = glyph[0].length;
    for (let r = 0; r < DOT_ROWS; r++) {
      for (let c = 0; c < gCols; c++) {
        if (glyph[r][c] === '#') {
          ctx.fillEllipse(new Rect((colX + c) * cell + inset, r * cell + inset, diam, diam));
        }
      }
    }
    colX += gCols + DOT_CHAR_GAP;
  }
  return ctx.getImage();
}

function renderRedDotImage(sizePt) {
  const s = sizePt || 7;
  const ctx = new DrawContext();
  ctx.size = new Size(s, s);
  ctx.opaque = false;
  ctx.respectScreenScale = true;
  ctx.setFillColor(new Color('#D71921'));
  ctx.fillEllipse(new Rect(0, 0, s, s));
  return ctx.getImage();
}

// --- Offline Astronomical Prayer Time Engine ---

const d2r = d => (d * Math.PI) / 180;
const r2d = r => (r * 180) / Math.PI;
const sinD = d => Math.sin(d2r(d));
const cosD = d => Math.cos(d2r(d));
const tanD = d => Math.tan(d2r(d));
const asinD = x => r2d(Math.asin(x));
const acosD = x => r2d(Math.acos(x));
const atan2D = (y, x) => r2d(Math.atan2(y, x));
const acotD = x => r2d(Math.atan(1 / x));
const fix = (v, range) => {
  const res = v - range * Math.floor(v / range);
  return res < 0 ? res + range : res;
};
const fixAngle = a => fix(a, 360);
const fixHour = h => fix(h, 24);
const timeDiff = (t1, t2) => fixHour(t2 - t1);

function julianDate(y, m, d) {
  let yy = y;
  let mm = m;
  if (mm <= 2) {
    yy -= 1;
    mm += 12;
  }
  const a = Math.floor(yy / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (yy + 4716)) + Math.floor(30.6001 * (mm + 1)) + d + b - 1524.5;
}

function sunPosition(jd) {
  const d = jd - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * d);
  const q = fixAngle(280.459 + 0.98564736 * d);
  const l = fixAngle(q + 1.915 * sinD(g) + 0.020 * sinD(2 * g));
  const e = 23.439 - 0.00000036 * d;
  const ra = atan2D(cosD(e) * sinD(l), cosD(l)) / 15;
  return {
    decl: asinD(sinD(e) * sinD(l)),
    eqt: q / 15 - fixHour(ra)
  };
}

function midDay(jDate, tf) {
  return fixHour(12 - sunPosition(jDate + tf).eqt);
}

function sunAngleTime(jDate, lat, ang, tf, ccw) {
  const decl = sunPosition(jDate + tf).decl;
  const noon = midDay(jDate, tf);
  const denom = cosD(decl) * cosD(lat);
  if (Math.abs(denom) < 1e-12) return NaN;
  const ch = (-sinD(ang) - sinD(decl) * sinD(lat)) / denom;
  if (ch < -1 || ch > 1) return NaN;
  return noon + (ccw ? -acosD(ch) / 15 : acosD(ch) / 15);
}

function calculateDay(y, m, d, lat, lon, tzHours, methodKey, asrFactor) {
  const method = METHODS[methodKey] || METHODS.JAKIM;
  const jDate = julianDate(y, m, d) - lon / 360;
  let t = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, sunset: 18, isha: 18 };
  const dp = (h, fb) => (Number.isNaN(h) ? fb : h) / 24;
  for (let i = 0; i < 2; i++) {
    const declA = sunPosition(jDate + dp(t.asr, 13)).decl;
    t = {
      fajr: sunAngleTime(jDate, lat, method.fajr, dp(t.fajr, 5), true),
      sunrise: sunAngleTime(jDate, lat, 0.833, dp(t.sunrise, 6), true),
      dhuhr: midDay(jDate, dp(t.dhuhr, 12)),
      asr: sunAngleTime(jDate, lat, -acotD(asrFactor + tanD(Math.abs(lat - declA))), dp(t.asr, 13), false),
      sunset: sunAngleTime(jDate, lat, 0.833, dp(t.sunset, 18), false),
      isha: method.ishaAngle != null ? sunAngleTime(jDate, lat, method.ishaAngle, dp(t.isha, 18), false) : t.sunset
    };
  }
  const sr = Number.isNaN(t.sunrise) ? t.dhuhr - 6 : t.sunrise;
  const ss = Number.isNaN(t.sunset) ? t.dhuhr + 6 : t.sunset;
  const nd = timeDiff(ss, sr);
  const fj = Number.isNaN(t.fajr) ? sr - nd * 0.5 : t.fajr;
  const isha = method.ishaMins != null
    ? ss + method.ishaMins / 60
    : (Number.isNaN(t.isha) ? ss + nd * 0.5 : t.isha);
  const off = method.offsets || {};
  const toM = (h, k) => Math.round((h + tzHours - lon / 15) * 60) + (off[k] || 0);
  return {
    fajr: toM(fj, 'fajr'),
    sunrise: toM(sr, 'sunrise'),
    dhuhr: toM(t.dhuhr, 'dhuhr'),
    asr: toM(Number.isNaN(t.asr) ? (t.dhuhr + ss) / 2 : t.asr, 'asr'),
    maghrib: toM(ss, 'maghrib'),
    isha: toM(isha, 'isha')
  };
}

function getDeviceTzHours(y, m, d, fallbackTz) {
  try {
    const offMins = new Date(y, m - 1, d, 12, 0).getTimezoneOffset();
    if (Number.isFinite(offMins)) return -offMins / 60;
  } catch (_) {
    // Use saved timezone fallback
  }
  return typeof fallbackTz === 'number' ? fallbackTz : 8;
}

function formatMins(totalMins, use24, compact12 = false) {
  const m = ((Math.round(totalMins) % 1440) + 1440) % 1440;
  const h24 = Math.floor(m / 60);
  const min = String(m % 60).padStart(2, '0');
  if (use24) return `${String(h24).padStart(2, '0')}:${min}`;
  const ampm = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 || 12;
  return compact12 ? `${h12}:${min}` : `${h12}:${min} ${ampm}`;
}

function formatCountdown(diffMins, dict) {
  const m = Math.max(0, Math.round(diffMins));
  if (m < 1) return `${dict.cdPrefix} <1m`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  if (h > 0 && r > 0) return `${dict.cdPrefix} ${h}${dict.cdHour} ${r}m`;
  return h > 0 ? `${dict.cdPrefix} ${h}${dict.cdHour}` : `${dict.cdPrefix} ${r}m`;
}

function formatHijri(dateObj, lang = 'ms') {
  const dict = I18N[lang] || I18N.ms;
  try {
    const parts = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric'
    }).formatToParts(dateObj);
    const day = parts.find(p => p.type === 'day')?.value || '';
    const monthIdx = parseInt(parts.find(p => p.type === 'month')?.value || '1', 10) - 1;
    const year = parts.find(p => p.type === 'year')?.value || '';
    if (!day || !year) return '';
    return `${day} ${dict.hijriMonths[Math.max(0, Math.min(11, monthIdx))]} ${year} ${dict.hijriEra}`;
  } catch (_) {
    return '';
  }
}

function formatGregorianShort(dateObj, lang = 'ms') {
  const dict = I18N[lang] || I18N.ms;
  try {
    return dateObj.toLocaleDateString(dict.locale, {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  } catch (_) {
    return dateObj.toDateString();
  }
}

function minsToDateOnDay(y, m, d, minsFromMidnight) {
  return new Date(y, m - 1, d, 0, Math.round(minsFromMidnight), 0, 0);
}

function resolveNextPrayer(nowDate, cfg, tzOverride = null) {
  const lang = cfg.language === 'en' ? 'en' : 'ms';
  const dict = I18N[lang];
  const y = nowDate.getFullYear();
  const m = nowDate.getMonth() + 1;
  const d = nowDate.getDate();
  const tz = tzOverride !== null ? tzOverride : getDeviceTzHours(y, m, d, cfg.tz);

  const today = calculateDay(y, m, d, cfg.lat, cfg.lon, tz, cfg.method, cfg.asrFactor);
  const tomDateObj = new Date(y, m - 1, d + 1, 12, 0, 0, 0);
  const ny = tomDateObj.getFullYear();
  const nm = tomDateObj.getMonth() + 1;
  const nd = tomDateObj.getDate();
  const tzTom = tzOverride !== null ? tzOverride : getDeviceTzHours(ny, nm, nd, cfg.tz);
  const tomorrow = calculateDay(ny, nm, nd, cfg.lat, cfg.lon, tzTom, cfg.method, cfg.asrFactor);

  const nowMins = nowDate.getHours() * 60 + nowDate.getMinutes() + nowDate.getSeconds() / 60;

  let nextPrayer = null;
  let isTomorrow = false;
  let targetDate = null;

  for (let i = 0; i < dict.prayers.length; i++) {
    const pr = dict.prayers[i];
    if (today[pr.key] > nowMins) {
      nextPrayer = { ...pr, mins: today[pr.key] };
      targetDate = minsToDateOnDay(y, m, d, today[pr.key]);
      break;
    }
  }

  if (!nextPrayer) {
    isTomorrow = true;
    const fajrDef = dict.prayers[0];
    nextPrayer = { ...fajrDef, mins: tomorrow.fajr + 1440 };
    targetDate = minsToDateOnDay(ny, nm, nd, tomorrow.fajr);
  }

  const diffMins = Math.max(0, (targetDate.getTime() - nowDate.getTime()) / 60000);
  return {
    today,
    tomorrow,
    nowMins,
    nextPrayer,
    isTomorrow,
    nextDate: targetDate,
    countdownText: formatCountdown(diffMins, dict),
    nextTimeText: formatMins(nextPrayer.mins, cfg.use24Hour),
    hijri: formatHijri(nowDate, lang),
    gregorian: formatGregorianShort(nowDate, lang),
    methodShort: (METHODS[cfg.method] || METHODS.JAKIM).short
  };
}

// --- Widget Typography Helpers ---

function makeFont(size, weight, isMono) {
  if (isMono) {
    return new Font(weight === 'bold' ? 'Menlo-Bold' : 'Menlo', size);
  }
  if (weight === 'monoBold') return Font.boldMonospacedSystemFont(size);
  if (weight === 'bold') return Font.boldSystemFont(size);
  if (weight === 'semibold') return Font.semiboldSystemFont(size);
  if (weight === 'medium') return Font.mediumSystemFont(size);
  return Font.systemFont(size);
}

function buildHeroStack(parent, res, dict, pal, dark, opts) {
  const isUmar = pal.isUmarPasha;
  const L = pal.light;
  const D = pal.dark;

  const hero = parent.addStack();
  hero.layoutVertically();
  hero.cornerRadius = isUmar ? 14 : 13;
  hero.setPadding(opts.padV, opts.padH, opts.padV, opts.padH);
  hero.borderColor = dynColor(L.heroBorder, D.heroBorder);
  hero.borderWidth = isUmar ? 1 : 0.5;

  if (pal.useGradientHero) {
    const grad = new LinearGradient();
    grad.colors = [dynColor(L.heroStart, D.heroStart), dynColor(L.heroEnd, D.heroEnd)];
    grad.locations = [0, 1];
    grad.startPoint = new Point(0, 0);
    grad.endPoint = new Point(1, 1);
    hero.backgroundGradient = grad;
  } else {
    hero.backgroundColor = dynColor(L.heroStart, D.heroStart);
  }

  const headerRow = hero.addStack();
  headerRow.layoutHorizontally();
  headerRow.centerAlignContent();
  if (isUmar) {
    const redDotImg = headerRow.addImage(renderRedDotImage(opts.dotSize || 6));
    redDotImg.imageSize = new Size(opts.dotSize || 6, opts.dotSize || 6);
    headerRow.addSpacer(5);
  }
  const headerLabel = opts.shortHeader ? dict.nextShort.toUpperCase() : dict.nextHeader;
  const headerTxt = headerRow.addText(headerLabel);
  headerTxt.font = makeFont(opts.headerSize, 'bold', pal.isMonospace);
  headerTxt.textColor = dynColor(L.heroSub, D.heroSub);
  headerTxt.lineLimit = 1;

  hero.addSpacer(opts.gapAfterHeader || 2);

  const nextName = res.isTomorrow ? `${res.nextPrayer.label} (${dict.tomorrow})` : res.nextPrayer.label;

  if (opts.horizontalBody) {
    const bodyRow = hero.addStack();
    bodyRow.layoutHorizontally();
    bodyRow.centerAlignContent();

    const nameTxt = bodyRow.addText(nextName);
    nameTxt.font = makeFont(opts.nameSize, 'bold', pal.isMonospace);
    nameTxt.textColor = dynColor(L.heroText, D.heroText);
    nameTxt.lineLimit = 1;
    nameTxt.minimumScaleFactor = 0.75;

    bodyRow.addSpacer();

    const rightCol = bodyRow.addStack();
    rightCol.layoutVertically();
    if (isUmar) {
      const hex = specHexOnly(dark ? D.heroGold : L.heroGold);
      const clockImg = rightCol.addImage(renderDotMatrixImage(res.nextTimeText, hex, opts.clockHeight));
      clockImg.resizable = true;
      clockImg.imageSize = new Size(
        Math.ceil((measureDotColumns(res.nextTimeText) / DOT_ROWS) * opts.clockHeight),
        opts.clockHeight
      );
    } else {
      const timeTxt = rightCol.addText(res.nextTimeText);
      timeTxt.font = makeFont(opts.timeSize, 'monoBold', pal.isMonospace);
      timeTxt.textColor = dynColor(L.heroGold, D.heroGold);
      timeTxt.lineLimit = 1;
      timeTxt.rightAlignText();
    }
    const cdTxt = rightCol.addDate(res.nextDate);
    cdTxt.applyRelativeStyle();
    cdTxt.font = makeFont(opts.cdSize, 'medium', pal.isMonospace);
    cdTxt.textColor = dynColor(L.heroSub, D.heroSub);
    cdTxt.lineLimit = 1;
    cdTxt.rightAlignText();
  } else {
    const nameTxt = hero.addText(nextName);
    nameTxt.font = makeFont(opts.nameSize, 'bold', pal.isMonospace);
    nameTxt.textColor = dynColor(L.heroText, D.heroText);
    nameTxt.lineLimit = 1;
    nameTxt.minimumScaleFactor = 0.75;

    hero.addSpacer(3);

    if (isUmar) {
      const hex = specHexOnly(dark ? D.heroGold : L.heroGold);
      const clockImg = hero.addImage(renderDotMatrixImage(res.nextTimeText, hex, opts.clockHeight));
      clockImg.resizable = true;
      clockImg.imageSize = new Size(
        Math.ceil((measureDotColumns(res.nextTimeText) / DOT_ROWS) * opts.clockHeight),
        opts.clockHeight
      );
    } else {
      const timeTxt = hero.addText(res.nextTimeText);
      timeTxt.font = makeFont(opts.timeSize, 'monoBold', pal.isMonospace);
      timeTxt.textColor = dynColor(L.heroGold, D.heroGold);
      timeTxt.lineLimit = 1;
      timeTxt.minimumScaleFactor = 0.75;
    }

    hero.addSpacer(2);

    const cdRow = hero.addStack();
    cdRow.layoutHorizontally();
    const cdTxt = cdRow.addDate(res.nextDate);
    cdTxt.applyRelativeStyle();
    cdTxt.font = makeFont(opts.cdSize, 'medium', pal.isMonospace);
    cdTxt.textColor = dynColor(L.heroSub, D.heroSub);
    cdTxt.lineLimit = 1;
    cdTxt.minimumScaleFactor = 0.8;
  }

  return hero;
}

function addSlotCell(parent, pr, res, pal, cfg, opts) {
  const isNext = !res.isTomorrow && res.nextPrayer.key === pr.key;
  const passed = res.today[pr.key] <= res.nowMins;
  const L = pal.light;
  const D = pal.dark;

  const cell = parent.addStack();
  cell.layoutVertically();
  cell.centerAlignContent();
  cell.cornerRadius = pal.isUmarPasha ? 10 : 9;
  cell.setPadding(opts.padV || 5, opts.padH || 3, opts.padV || 5, opts.padH || 3);
  cell.backgroundColor = isNext ? dynColor(L.pillBg, D.pillBg) : dynColor(L.itemBg, D.itemBg);
  if (pal.isUmarPasha) {
    cell.borderColor = isNext ? dynColor(L.pillBg, D.pillBg) : dynColor(L.border, D.border);
    cell.borderWidth = 1;
  }

  const labelColor = isNext
    ? dynColor(L.pillText, D.pillText)
    : (passed ? dynColor(L.textPassed, D.textPassed) : dynColor(L.textSecondary, D.textSecondary));
  const timeColor = isNext
    ? dynColor(L.pillText, D.pillText)
    : (passed ? dynColor(L.textPassed, D.textPassed) : dynColor(L.textPrimary, D.textPrimary));

  const lbl = cell.addText(opts.fullLabel ? pr.label : pr.short);
  lbl.font = makeFont(opts.labelSize || 9, 'bold', pal.isMonospace);
  lbl.textColor = labelColor;
  lbl.centerAlignText();
  lbl.lineLimit = 1;
  lbl.minimumScaleFactor = 0.7;

  cell.addSpacer(2);

  const tStr = formatMins(res.today[pr.key], cfg.use24Hour, !opts.fullTime);
  const tTxt = cell.addText(tStr);
  tTxt.font = makeFont(opts.timeSize || 10, 'monoBold', pal.isMonospace);
  tTxt.textColor = timeColor;
  tTxt.centerAlignText();
  tTxt.lineLimit = 1;
  tTxt.minimumScaleFactor = 0.7;

  return cell;
}

function addSlotRow(parent, pr, res, pal, cfg, opts) {
  const isNext = !res.isTomorrow && res.nextPrayer.key === pr.key;
  const passed = res.today[pr.key] <= res.nowMins;
  const L = pal.light;
  const D = pal.dark;

  const row = parent.addStack();
  row.layoutHorizontally();
  row.centerAlignContent();
  row.cornerRadius = pal.isUmarPasha ? 11 : 10;
  row.setPadding(opts.padV || 6, opts.padH || 10, opts.padV || 6, opts.padH || 10);
  row.backgroundColor = isNext ? dynColor(L.pillBg, D.pillBg) : dynColor(L.itemBg, D.itemBg);
  if (pal.isUmarPasha) {
    row.borderColor = isNext ? dynColor(L.pillBg, D.pillBg) : dynColor(L.border, D.border);
    row.borderWidth = 1;
  }

  const labelColor = isNext
    ? dynColor(L.pillText, D.pillText)
    : (passed ? dynColor(L.textPassed, D.textPassed) : dynColor(L.textSecondary, D.textSecondary));
  const timeColor = isNext
    ? dynColor(L.pillText, D.pillText)
    : (passed ? dynColor(L.textPassed, D.textPassed) : dynColor(L.textPrimary, D.textPrimary));

  if (pal.isUmarPasha && isNext) {
    const dotTxt = row.addText('● ');
    dotTxt.font = makeFont(opts.fontSize || 12, 'bold', false);
    dotTxt.textColor = dynColor(L.pillText, D.pillText);
  }

  const lbl = row.addText(pr.label);
  lbl.font = makeFont(opts.fontSize || 12, 'bold', pal.isMonospace);
  lbl.textColor = labelColor;
  lbl.lineLimit = 1;

  row.addSpacer();

  const tm = row.addText(formatMins(res.today[pr.key], cfg.use24Hour, false));
  tm.font = makeFont(opts.fontSize || 12, 'monoBold', pal.isMonospace);
  tm.textColor = timeColor;
  tm.lineLimit = 1;

  return row;
}

// --- Widget Builder (All 6 iPadOS / iOS Families) ---

function buildWidget(family, cfg, nowDate = new Date(), widgetParam = '') {
  const paramTheme = typeof widgetParam === 'string' && widgetParam.trim()
    ? resolveThemeKey(widgetParam, cfg.theme)
    : resolveThemeKey(cfg.theme);
  const pal = THEMES[paramTheme];
  const lang = cfg.language === 'en' ? 'en' : 'ms';
  const dict = I18N[lang];
  const edition = getEditionName(paramTheme);
  const dark = isDarkMode();
  const L = pal.light;
  const D = pal.dark;

  const res = resolveNextPrayer(nowDate, cfg);
  const w = new ListWidget();
  w.refreshAfterDate = new Date(Math.min(res.nextDate.getTime() + 60000, nowDate.getTime() + 30 * 60000));

  // Lock Screen Widgets
  if (family === 'accessoryInline') {
    const nextShort = res.isTomorrow ? `${res.nextPrayer.short} (${dict.tomorrow})` : res.nextPrayer.short;
    const inlineTxt = w.addText(`${nextShort} ${res.nextTimeText} • ${res.countdownText}`);
    inlineTxt.font = makeFont(12, 'semibold', pal.isMonospace);
    inlineTxt.lineLimit = 1;
    return w;
  }

  if (family === 'accessoryRectangular') {
    w.setPadding(4, 6, 4, 6);
    const hdr = w.addText(dict.nextHeader);
    hdr.font = makeFont(9, 'bold', pal.isMonospace);
    hdr.textOpacity = 0.75;
    hdr.lineLimit = 1;

    const nm = w.addText(`${res.nextPrayer.label} • ${res.nextTimeText}`);
    nm.font = makeFont(14, 'bold', pal.isMonospace);
    nm.lineLimit = 1;
    nm.minimumScaleFactor = 0.75;

    const cd = w.addDate(res.nextDate);
    cd.applyRelativeStyle();
    cd.font = makeFont(11, 'medium', pal.isMonospace);
    cd.textOpacity = 0.85;
    cd.lineLimit = 1;
    return w;
  }

  // Home Screen Widgets background
  w.backgroundColor = dynColor(L.surface, D.surface);

  const addLocationRow = (fontSize, showDate, showBadge) => {
    const top = w.addStack();
    top.layoutHorizontally();
    top.centerAlignContent();

    const locSym = SFSymbol.named('location.fill');
    locSym.applyFont(Font.systemFont(fontSize));
    const locImg = top.addImage(locSym.image);
    locImg.imageSize = new Size(fontSize + 1, fontSize + 1);
    locImg.tintColor = dynColor(L.icon, D.icon);

    top.addSpacer(4);

    const locTxt = top.addText(cfg.cityName || 'Kuala Lumpur, MY');
    locTxt.font = makeFont(fontSize, 'bold', pal.isMonospace);
    locTxt.textColor = dynColor(L.textPrimary, D.textPrimary);
    locTxt.lineLimit = 1;
    locTxt.minimumScaleFactor = 0.8;

    top.addSpacer();

    if (showDate) {
      const dateStr = res.hijri || res.gregorian;
      const dTxt = top.addText(dateStr);
      dTxt.font = makeFont(fontSize - 1, 'medium', pal.isMonospace);
      dTxt.textColor = dynColor(L.textSecondary, D.textSecondary);
      dTxt.lineLimit = 1;
    }

    if (showBadge) {
      if (showDate) top.addSpacer(6);
      const pill = top.addStack();
      pill.cornerRadius = 6;
      pill.setPadding(2, 6, 2, 6);
      pill.backgroundColor = dynColor(L.pillBg, D.pillBg);
      const bTxt = pill.addText(res.methodShort);
      bTxt.font = makeFont(9, 'bold', pal.isMonospace);
      bTxt.textColor = dynColor(L.pillText, D.pillText);
      bTxt.lineLimit = 1;
    }
  };

  if (family === 'small') {
    w.setPadding(11, 11, 11, 11);
    addLocationRow(10, false, false);
    w.addSpacer(6);
    buildHeroStack(w, res, dict, pal, dark, {
      padV: 10,
      padH: 10,
      headerSize: 8,
      nameSize: 15,
      timeSize: 19,
      cdSize: 10,
      clockHeight: 17,
      dotSize: 5,
      horizontalBody: false,
      shortHeader: true
    });
    return w;
  }

  if (family === 'medium') {
    w.setPadding(10, 12, 10, 12);
    addLocationRow(11, true, false);
    w.addSpacer(5);
    buildHeroStack(w, res, dict, pal, dark, {
      padV: 8,
      padH: 11,
      headerSize: 8,
      nameSize: 15,
      timeSize: 17,
      cdSize: 10,
      clockHeight: 16,
      dotSize: 5,
      horizontalBody: true,
      shortHeader: false,
      gapAfterHeader: 1
    });
    w.addSpacer(6);
    const strip = w.addStack();
    strip.layoutHorizontally();
    for (let i = 0; i < dict.prayers.length; i++) {
      addSlotCell(strip, dict.prayers[i], res, pal, cfg, {
        padV: 5,
        padH: 3,
        labelSize: 9,
        timeSize: 10,
        fullLabel: false,
        fullTime: false
      });
      if (i < dict.prayers.length - 1) strip.addSpacer(4);
    }
    return w;
  }

  if (family === 'extraLarge') {
    w.setPadding(16, 18, 16, 18);
    const rootRow = w.addStack();
    rootRow.layoutHorizontally();
    rootRow.topAlignContent();

    // Left Pane: Title + Edition + Location + Hero + Method
    const left = rootRow.addStack();
    left.layoutVertically();
    left.size = new Size(275, 0);

    const brandRow = left.addStack();
    brandRow.layoutHorizontally();
    brandRow.centerAlignContent();
    const titleTxt = brandRow.addText(dict.appTitle);
    titleTxt.font = makeFont(16, 'bold', pal.isMonospace);
    titleTxt.textColor = dynColor(L.textPrimary, D.textPrimary);
    brandRow.addSpacer(7);
    const edPill = brandRow.addStack();
    edPill.cornerRadius = 6;
    edPill.setPadding(2, 7, 2, 7);
    edPill.backgroundColor = dynColor(L.pillBg, D.pillBg);
    const edTxt = edPill.addText(edition);
    edTxt.font = makeFont(10, 'bold', pal.isMonospace);
    edTxt.textColor = dynColor(L.pillText, D.pillText);

    left.addSpacer(4);

    const locRow = left.addStack();
    locRow.layoutHorizontally();
    locRow.centerAlignContent();
    const sym = SFSymbol.named('location.fill');
    sym.applyFont(Font.systemFont(11));
    const lImg = locRow.addImage(sym.image);
    lImg.imageSize = new Size(11, 11);
    lImg.tintColor = dynColor(L.icon, D.icon);
    locRow.addSpacer(4);
    const lTxt = locRow.addText(cfg.cityName || 'Kuala Lumpur, MY');
    lTxt.font = makeFont(12, 'bold', pal.isMonospace);
    lTxt.textColor = dynColor(L.textPrimary, D.textPrimary);
    lTxt.lineLimit = 1;

    left.addSpacer(2);
    const fullDate = res.hijri ? `${res.hijri} • ${res.gregorian}` : res.gregorian;
    const dTxt = left.addText(fullDate);
    dTxt.font = makeFont(11, 'medium', pal.isMonospace);
    dTxt.textColor = dynColor(L.textSecondary, D.textSecondary);
    dTxt.lineLimit = 1;

    left.addSpacer(10);

    buildHeroStack(left, res, dict, pal, dark, {
      padV: 14,
      padH: 14,
      headerSize: 10,
      nameSize: 20,
      timeSize: 25,
      cdSize: 12,
      clockHeight: 22,
      dotSize: 7,
      horizontalBody: false,
      shortHeader: false,
      gapAfterHeader: 3
    });

    left.addSpacer();

    const metaRow = left.addStack();
    metaRow.layoutHorizontally();
    metaRow.centerAlignContent();
    const methodBadge = metaRow.addStack();
    methodBadge.cornerRadius = 7;
    methodBadge.setPadding(3, 8, 3, 8);
    methodBadge.backgroundColor = dynColor(L.itemBg, D.itemBg);
    const mTxt = methodBadge.addText(`${res.methodShort} • ${getThemeLabel(paramTheme, lang, cfg.useClubNames)}`);
    mTxt.font = makeFont(10, 'semibold', pal.isMonospace);
    mTxt.textColor = dynColor(L.textSecondary, D.textSecondary);
    mTxt.lineLimit = 1;

    rootRow.addSpacer(16);

    // Right Pane: Today's 6 Prayer Rows
    const right = rootRow.addStack();
    right.layoutVertically();
    const schedHdr = right.addText(dict.todayTitle);
    schedHdr.font = makeFont(12, 'bold', pal.isMonospace);
    schedHdr.textColor = dynColor(L.textSecondary, D.textSecondary);
    right.addSpacer(6);

    for (let i = 0; i < dict.prayers.length; i++) {
      addSlotRow(right, dict.prayers[i], res, pal, cfg, {
        padV: 9,
        padH: 12,
        fontSize: 13
      });
      if (i < dict.prayers.length - 1) right.addSpacer(5);
    }

    return w;
  }

  // Default: 'large' (iPad 4x4)
  w.setPadding(14, 14, 14, 14);
  const topRow = w.addStack();
  topRow.layoutHorizontally();
  topRow.centerAlignContent();
  const lSym = SFSymbol.named('location.fill');
  lSym.applyFont(Font.systemFont(11));
  const lIcon = topRow.addImage(lSym.image);
  lIcon.imageSize = new Size(12, 12);
  lIcon.tintColor = dynColor(L.icon, D.icon);
  topRow.addSpacer(4);
  const lName = topRow.addText(cfg.cityName || 'Kuala Lumpur, MY');
  lName.font = makeFont(12, 'bold', pal.isMonospace);
  lName.textColor = dynColor(L.textPrimary, D.textPrimary);
  lName.lineLimit = 1;
  topRow.addSpacer();
  const edTag = topRow.addStack();
  edTag.cornerRadius = 6;
  edTag.setPadding(2, 6, 2, 6);
  edTag.backgroundColor = dynColor(L.pillBg, D.pillBg);
  const edText = edTag.addText(edition);
  edText.font = makeFont(9, 'bold', pal.isMonospace);
  edText.textColor = dynColor(L.pillText, D.pillText);

  w.addSpacer(3);
  const lgDate = res.hijri ? `${res.hijri} • ${res.gregorian} • ${res.methodShort}` : `${res.gregorian} • ${res.methodShort}`;
  const lgDateTxt = w.addText(lgDate);
  lgDateTxt.font = makeFont(10, 'medium', pal.isMonospace);
  lgDateTxt.textColor = dynColor(L.textSecondary, D.textSecondary);
  lgDateTxt.lineLimit = 1;

  w.addSpacer(8);
  buildHeroStack(w, res, dict, pal, dark, {
    padV: 10,
    padH: 12,
    headerSize: 9,
    nameSize: 17,
    timeSize: 20,
    cdSize: 11,
    clockHeight: 19,
    dotSize: 6,
    horizontalBody: true,
    shortHeader: false,
    gapAfterHeader: 2
  });

  w.addSpacer(8);
  for (let i = 0; i < dict.prayers.length; i++) {
    addSlotRow(w, dict.prayers[i], res, pal, cfg, {
      padV: 6,
      padH: 10,
      fontSize: 12
    });
    if (i < dict.prayers.length - 1) w.addSpacer(4);
  }

  return w;
}

// --- Config Storage & Notification Scheduler (iPad / Scriptable Runtime Only) ---

function getStorage() {
  let fm;
  try {
    fm = FileManager.iCloud();
    // Touch documentsDirectory to verify iCloud entitlement works
    fm.documentsDirectory();
  } catch (_) {
    fm = FileManager.local();
  }
  const path = fm.joinPath(fm.documentsDirectory(), 'WaktuSolat_config.json');
  return { fm, path };
}

function loadConfig() {
  const { fm, path } = getStorage();
  if (fm.fileExists(path)) {
    try {
      if (fm.isFileStoredIniCloud && fm.isFileStoredIniCloud(path) && !fm.isFileDownloaded(path)) {
        // Note: reading downloaded config; Scriptable reads string synchronously once synced
      }
      const parsed = JSON.parse(fm.readString(path));
      return { ...DEFAULT_CONFIG, ...parsed };
    } catch (_) {
      return { ...DEFAULT_CONFIG };
    }
  }
  return { ...DEFAULT_CONFIG };
}

function saveConfig(cfg) {
  const { fm, path } = getStorage();
  fm.writeString(path, JSON.stringify(cfg, null, 2));
}

async function syncPrayerNotifications(cfg) {
  try {
    const pending = await Notification.allPending();
    const oldIds = pending
      .map(n => n.identifier)
      .filter(id => typeof id === 'string' && id.startsWith('waktusolat_'));
    if (oldIds.length > 0) {
      await Notification.removePending(oldIds);
    }
  } catch (_) {
    // Continue gracefully
  }

  if (!cfg.notificationsEnabled) return 0;

  const lang = cfg.language === 'en' ? 'en' : 'ms';
  const dict = I18N[lang];
  const now = new Date();
  let scheduled = 0;

  for (let dayOffset = 0; dayOffset <= 1; dayOffset++) {
    const dayObj = new Date(now.getFullYear(), now.getMonth(), now.getDate() + dayOffset, 12, 0, 0, 0);
    const y = dayObj.getFullYear();
    const m = dayObj.getMonth() + 1;
    const d = dayObj.getDate();
    const tz = getDeviceTzHours(y, m, d, cfg.tz);
    const dayTimes = calculateDay(y, m, d, cfg.lat, cfg.lon, tz, cfg.method, cfg.asrFactor);

    for (const pr of dict.prayers) {
      if (!pr.fard) continue;
      const fireAt = minsToDateOnDay(y, m, d, dayTimes[pr.key]);
      if (fireAt.getTime() <= now.getTime() + 5000) continue;

      const notif = new Notification();
      notif.identifier = `waktusolat_${y}${String(m).padStart(2, '0')}${String(d).padStart(2, '0')}_${pr.key}`;
      notif.title = dict.notifTitle(pr.label);
      notif.body = dict.notifBody(pr.label, formatMins(dayTimes[pr.key], cfg.use24Hour), cfg.cityName);
      notif.sound = 'default';
      notif.setTriggerDate(fireAt);
      await notif.schedule();
      scheduled++;
    }
  }
  return scheduled;
}

async function sendTestNotification(cfg) {
  const lang = cfg.language === 'en' ? 'en' : 'ms';
  const dict = I18N[lang];
  const notif = new Notification();
  notif.identifier = `waktusolat_test_${Date.now()}`;
  notif.title = dict.testTitle;
  notif.body = dict.testBody(getEditionName(cfg.theme));
  notif.sound = 'default';
  notif.setTriggerDate(new Date(Date.now() + 2000));
  await notif.schedule();
}

// --- Interactive Scriptable Menu UI ---

async function pickFromList(title, message, options, cancelLabel) {
  const a = new Alert();
  a.title = title;
  if (message) a.message = message;
  for (const opt of options) a.addAction(opt);
  a.addCancelAction(cancelLabel || 'Batal / Cancel');
  return a.presentSheet();
}

async function runSettingsApp() {
  let cfg = loadConfig();

  while (true) {
    const lang = cfg.language === 'en' ? 'en' : 'ms';
    const res = resolveNextPrayer(new Date(), cfg);
    const themeLabel = getThemeLabel(cfg.theme, lang, cfg.useClubNames);
    const edition = getEditionName(cfg.theme);

    const a = new Alert();
    a.title = `${I18N[lang].appTitle} • ${edition}`;
    a.message =
      `${cfg.cityName} (${res.methodShort})\n` +
      `${I18N[lang].nextShort}: ${res.nextPrayer.label} ${res.nextTimeText} (${res.countdownText})\n` +
      `Tema: ${themeLabel}\n` +
      `Notifikasi 5 Waktu: ${cfg.notificationsEnabled ? 'ON' : 'OFF'}`;

    a.addAction('Preview Widget (iPad Sizes)');
    a.addAction(`Tema Warna: ${themeLabel}`);
    a.addAction(`Lokasi: ${cfg.cityName}`);
    a.addAction(`Kaedah & Format (${res.methodShort} / ${cfg.use24Hour ? '24j' : '12j'})`);
    a.addAction(`Notifikasi 5 Waktu: ${cfg.notificationsEnabled ? 'ON (Jadualkan)' : 'OFF'}`);
    a.addAction('Uji Bunyi Notifikasi (Test 2s)');
    a.addAction(`Bahasa / Language (${lang === 'ms' ? 'BM' : 'EN'})`);
    a.addAction(`Stail Nama Tema (${cfg.useClubNames ? 'Clubs / Custom' : 'Classic'})`);
    a.addCancelAction('Simpan & Tutup / Done');

    const choice = await a.presentSheet();
    if (choice === -1) {
      saveConfig(cfg);
      if (cfg.notificationsEnabled) await syncPrayerNotifications(cfg);
      break;
    }

    if (choice === 0) {
      const sz = await pickFromList('Preview Widget', 'Pilih saiz widget iPad:', [
        'Small (2×2)',
        'Medium (4×2)',
        'Large (4×4)',
        'Extra Large (iPad 8×4)'
      ]);
      if (sz === 0) await buildWidget('small', cfg).presentSmall();
      else if (sz === 1) await buildWidget('medium', cfg).presentMedium();
      else if (sz === 2) await buildWidget('large', cfg).presentLarge();
      else if (sz === 3) await buildWidget('extraLarge', cfg).presentExtraLarge();
    } else if (choice === 1) {
      const labels = THEME_ORDER.map(k => {
        const mark = k === cfg.theme ? '✓ ' : '';
        return `${mark}${getThemeLabel(k, lang, cfg.useClubNames)}`;
      });
      const idx = await pickFromList('Pilih Tema / Color Theme', `Semasa: ${themeLabel}`, labels);
      if (idx >= 0) {
        cfg.theme = THEME_ORDER[idx];
        saveConfig(cfg);
      }
    } else if (choice === 2) {
      const cityKeys = Object.keys(CITIES);
      const opts = [
        '📍 Guna GPS iPad (Current Location)',
        ...cityKeys.map(k => CITIES[k].name),
        '✏️ Tetap Manual (Lat/Lon)'
      ];
      const idx = await pickFromList('Lokasi / Location', `Semasa: ${cfg.cityName}`, opts);
      if (idx === 0) {
        try {
          Location.setAccuracyToKilometer();
          const loc = await Location.current();
          let placeName = `${loc.latitude.toFixed(2)}, ${loc.longitude.toFixed(2)}`;
          try {
            const rev = await Location.reverseGeocode(loc.latitude, loc.longitude);
            if (rev && rev.length > 0) {
              const p = rev[0];
              placeName = [p.locality || p.subAdministrativeArea, p.isoCountryCode || p.country]
                .filter(Boolean)
                .join(', ') || placeName;
            }
          } catch (_) {
            // Fallback to coordinates if geocoder offline
          }
          cfg.cityKey = 'gps';
          cfg.cityName = placeName;
          cfg.lat = loc.latitude;
          cfg.lon = loc.longitude;
          saveConfig(cfg);
          if (cfg.notificationsEnabled) await syncPrayerNotifications(cfg);
        } catch (err) {
          const errAlert = new Alert();
          errAlert.title = 'Lokasi Tidak Tersedia';
          errAlert.message = String(err && err.message ? err.message : err);
          errAlert.addAction('OK');
          await errAlert.presentAlert();
        }
      } else if (idx >= 1 && idx <= cityKeys.length) {
        const chosen = CITIES[cityKeys[idx - 1]];
        cfg.cityKey = cityKeys[idx - 1];
        cfg.cityName = chosen.name;
        cfg.lat = chosen.lat;
        cfg.lon = chosen.lon;
        cfg.tz = chosen.tz;
        cfg.method = chosen.method;
        saveConfig(cfg);
        if (cfg.notificationsEnabled) await syncPrayerNotifications(cfg);
      } else if (idx === cityKeys.length + 1) {
        const ma = new Alert();
        ma.title = 'Lokasi Manual';
        ma.addTextField('Nama Bandar / City', cfg.cityName);
        ma.addTextField('Latitud / Latitude', String(cfg.lat));
        ma.addTextField('Longitud / Longitude', String(cfg.lon));
        ma.addAction('Simpan / Save');
        ma.addCancelAction('Batal');
        if ((await ma.presentAlert()) === 0) {
          const latVal = parseFloat(ma.textFieldValue(1));
          const lonVal = parseFloat(ma.textFieldValue(2));
          if (Number.isFinite(latVal) && Number.isFinite(lonVal) && latVal >= -90 && latVal <= 90 && lonVal >= -180 && lonVal <= 180) {
            cfg.cityKey = 'manual';
            cfg.cityName = ma.textFieldValue(0).trim() || `${latVal.toFixed(2)}, ${lonVal.toFixed(2)}`;
            cfg.lat = latVal;
            cfg.lon = lonVal;
            saveConfig(cfg);
            if (cfg.notificationsEnabled) await syncPrayerNotifications(cfg);
          }
        }
      }
    } else if (choice === 3) {
      const mKeys = Object.keys(METHODS);
      const opts = [
        ...mKeys.map(k => `${k === cfg.method ? '✓ ' : ''}${lang === 'en' ? METHODS[k].labelEn : METHODS[k].labelMs}`),
        `Toggle Format: ${cfg.use24Hour ? '24-hour → 12-hour' : '12-hour → 24-hour'}`,
        `Toggle Asr: ${cfg.asrFactor === 1 ? "Shafi'i → Hanafi" : "Hanafi → Shafi'i"}`
      ];
      const idx = await pickFromList('Kaedah & Format', null, opts);
      if (idx >= 0 && idx < mKeys.length) {
        cfg.method = mKeys[idx];
      } else if (idx === mKeys.length) {
        cfg.use24Hour = !cfg.use24Hour;
      } else if (idx === mKeys.length + 1) {
        cfg.asrFactor = cfg.asrFactor === 1 ? 2 : 1;
      }
      if (idx >= 0) {
        saveConfig(cfg);
        if (cfg.notificationsEnabled) await syncPrayerNotifications(cfg);
      }
    } else if (choice === 4) {
      cfg.notificationsEnabled = !cfg.notificationsEnabled;
      saveConfig(cfg);
      const count = await syncPrayerNotifications(cfg);
      const na = new Alert();
      na.title = cfg.notificationsEnabled ? 'Notifikasi Diaktifkan' : 'Notifikasi Dimatikan';
      na.message = cfg.notificationsEnabled
        ? `${count} notifikasi waktu solat dijadualkan (hari ini & esok).`
        : 'Semua notifikasi waktu solat yang dijadualkan telah dibuang.';
      na.addAction('OK');
      await na.presentAlert();
    } else if (choice === 5) {
      await sendTestNotification(cfg);
      const ta = new Alert();
      ta.title = 'Ujian Notifikasi Dihantar';
      ta.message = 'Notifikasi ujian akan berbunyi dalam 2 saat.';
      ta.addAction('OK');
      await ta.presentAlert();
    } else if (choice === 6) {
      cfg.language = lang === 'ms' ? 'en' : 'ms';
      saveConfig(cfg);
      if (cfg.notificationsEnabled) await syncPrayerNotifications(cfg);
    } else if (choice === 7) {
      cfg.useClubNames = !cfg.useClubNames;
      saveConfig(cfg);
    }
  }
}

async function main() {
  const cfg = loadConfig();
  if (typeof config !== 'undefined' && config.runsInWidget) {
    const family = config.widgetFamily || 'large';
    const param = typeof args !== 'undefined' ? (args.widgetParameter || '') : '';
    const widget = buildWidget(family, cfg, new Date(), param);
    Script.setWidget(widget);
    if (cfg.notificationsEnabled) {
      await syncPrayerNotifications(cfg);
    }
    Script.complete();
  } else {
    await runSettingsApp();
    Script.complete();
  }
}

if (typeof Script !== 'undefined') {
  main();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    THEME_ORDER,
    THEMES,
    METHODS,
    CITIES,
    I18N,
    DEFAULT_CONFIG,
    resolveThemeKey,
    getEditionName,
    getThemeLabel,
    dotGlyphFor,
    measureDotColumns,
    calculateDay,
    resolveNextPrayer,
    formatMins,
    formatCountdown,
    formatHijri,
    buildWidget
  };
}
