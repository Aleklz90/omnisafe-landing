/**
 * All page copy lives here.
 *
 * Lines marked TODO(copy) could not be read in full from Figma (the layer
 * export cuts text at ~70 characters, or the final design frame was not
 * readable yet). They end with "…" and must be replaced with the final text.
 */

export const nav = [
  { label: "Напрямки", href: "#directions" },
  { label: "Для кого", href: "#audience" },
  { label: "Як працюємо", href: "#process" },
  { label: "Принципи", href: "#principles" },
  { label: "FAQ", href: "#faq" },
] as const;

export const hero = {
  brand: "OmniSafe_",
  // TODO(copy): only the first two rotating phrases are confirmed in the design.
  // Keep each phrase to 16 characters or fewer: that is what fits one line at 390px.
  phrases: [
    "Захист вашого ПК",
    "Захист смартфону",
    "Захист мережі",
    "Криптоплатежі",
    "Кібергігієна",
    "Фізична безпека",
  ],
  cta: { label: "Переглянути напрямки", href: "#directions" },
};

export const promises = [
  "$ start --free-first-call",
  "$ privacy --by-default",
  "$ no trackers --on-this-website",
];

export const intro = {
  title: "Ваш цифровий слід більший, ніж здається_",
  lead: ["Зазвичай атаки починаються не зі злому,", "а зі збору інформації."],
};

export type Stat = {
  /** Text before the animated number, e.g. "$" */
  prefix?: string;
  value: number;
  /** Decimal places shown; the design uses a comma as the separator */
  decimals?: number;
  suffix?: string;
  delta?: string;
  caption: string;
  source: string;
};

export const stats: Stat[] = [
  {
    value: 60,
    suffix: "%",
    caption: "Зломів пов’язані з людським фактором",
    source: "[src: Verizon DBIR 2025]",
  },
  {
    value: 5927,
    delta: "+37%",
    caption: "Кібератак опрацював CERT-UA у 2025",
    source: "[src: CERT-UA/Держспецзв’язку]",
  },
  {
    prefix: "$",
    value: 20.9,
    decimals: 1,
    delta: "+26%",
    caption: "Млрд. втрат від кіберзлочинів у 2025",
    source: "[src: FBI IC3, 2025]",
  },
];

export type Direction = {
  tab: string;
  title: string;
  text: string;
  features: string[];
  command: string;
};

export const directionsHeading = {
  title: "Напрямки захисту_",
  lead: "налаштовуємо захищене середовище, мережу та звички для людей і команд.",
};

export const directions: Direction[] = [
  {
    tab: "Захист ПК",
    title: "Захищене середовище для ПК",
    text: "Будуємо ізольоване середовище для чутливої роботи: від завантажувальної флешки до повноцінної віртуалізованої системи. Ви отримуєте налаштовану систему і зрозумілу інструкцію.",
    features: [
      "Налаштування Whonix/Tails",
      "шифрування дисків і контейнерів (VeraCrypt)",
      "Live USB із персональним профілем",
      "захист від зовнішніх носіїв (Live Boot);",
      "BIOS/UEFI: пароль, загрузка, Secure Boot.",
      "функція екстреного вимкнення",
    ],
    command: "$ Protected environment --for PC",
  },
  // TODO(copy): tabs 02–06 are taken from the wireframe; the final design
  // frames for these tabs still need to be read. Texts ending in "…" are cut.
  {
    tab: "Захист смартфона",
    title: "Захищений смартфон",
    text: "Налаштовуємо смартфон так, щоб застосунки не бачили зайвого, а трафік …",
    features: [
      "GrapheneOS, LineageOS, чистий Android, налаштування iPhone",
      "ізоляція застосунків (окремі профілі, обмеження дозволів)",
      "VPN, Tor та проксі для окремих застосунків",
      "зменшення телеметрії й фонового збору даних",
    ],
    command: "$ Protected environment --for smartphone",
  },
  {
    tab: "Захист мережі",
    title: "Захищена мережа",
    text: "Перетворюємо звичайний роутер на інструмент захисту: власна прошивка, …",
    features: [
      "кастомна прошивка роутера, налаштування GL.iNet",
      "проксі трафіку через Tor, VPN",
      "зашумлення трафіку",
      "безпечне сегментування мережі …",
      "портативні рішення: безпечні WiFi-модеми для роботи в дорозі",
    ],
    command: "$ Protected environment --for network",
  },
  {
    tab: "Криптоплатежі",
    title: "Безпека й конфіденційність криптоплатежів",
    text: "Навчальна програма для тих, хто працює з криптоактивами. Пояснюємо, як…",
    features: [
      "основи блокчейну, смартконтрактів і токенів;",
      "як працюють біржі, мости (bridges) та інструменти конфіденційності …",
      "безпечне зберігання й гігієна гаманців",
      "захист від деанонімізації, фішингу та вимагання",
      "захист даних на пристрої від несанкціонованого доступу",
    ],
    command: "$ Protected environment --for crypto",
  },
  {
    tab: "Кібергігієна/OSINT",
    title: "Кібергігієна та протидія OSINT",
    text: "Ми показуємо, що про вас або вашу компанію можна дізнатися з відкритих…",
    features: [
      "аудит відкритих даних: соцмережі, коментарі, групи, чати, канали",
      "аналіз поведінкових патернів …",
      "план зменшення цифрового сліду",
      "навчання методам протидії OSINT-аналізу",
      "контрольна перевірка через певний час",
    ],
    command: "$ Protected environment --against OSINT",
  },
  {
    tab: "Фізична безпека",
    title: "Фізична безпека та людський фактор",
    text: "Витік інформації часто починається зі звичок, доступів і процедур, а н…",
    features: [
      "аудит фізичної безпеки приміщення …",
      "тренінги для команди …",
      "перевірка стійкості до соціальної інженерії",
      "аналіз каналів витоку …",
      "сценарні навчання …",
      "оцінка особистих ризиків керівників і ключових співробітників",
    ],
    command: "$ Protected environment --for people",
  },
];

export const audienceHeading = {
  title: "Для кого ми працюємо_",
  lead: "Люди й команди, для яких приватність є частиною безпеки.",
};

/**
 * Numeric order. Mobile lays these out row by row in two columns, desktop
 * column by column in three. (The desktop frame swaps 09 and 10; the mobile
 * frame has them in order, which is what is used here.)
 */
export const audience = [
  ["ID_01", "Керівники"],
  ["ID_02", "Власники бізнесу"],
  ["ID_03", "Правозахисники/НКО"],
  ["ID_04", "Активісти"],
  ["ID_05", "Волонтери"],
  ["ID_06", "Власники крипти"],
  ["ID_07", "Криптоінвестори"],
  ["ID_08", "Юристи/адвокати"],
  ["ID_09", "IT-фахівці"],
  ["ID_10", "Віддалені працівники"],
  ["ID_11", "Публічні особи"],
  ["ID_12", "Інфлюенсери"],
] as const;

export const audienceCommand = "$ omnisafe start --free-call";

export const processHeading = {
  title: "Як ми працюємо_",
  // TODO(copy): the design repeats the "Для кого" lead here; looks like a placeholder.
  lead: "Люди й команди, для яких приватність є частиною безпеки.",
};

export const steps = [
  {
    title: "Консультація",
    text: "Ви розповідаєте про ситуацію і ми разом визначаємо, від кого й від чого потрібен захист",
    command: "$ omnisafe --Start",
  },
  {
    title: "Пропозиція",
    text: "Чітко пояснюємо, що робимо, скільки це коштує й скільки часу займе.",
    command: "$ omnisafe --offer",
  },
  {
    title: "Налаштування",
    text: "Налаштовуємо та вчимо користуватися, доки ви не станете працювати самостійно.",
    command: "$ omnisafe --train",
  },
  {
    title: "Перевірка",
    text: "Повертаємося, щоб переконатися, що все працює, і оновити налаштування.",
    command: "$ omnisafe --verify",
  },
];

export const principlesHeading = {
  title: "Наші принципи_",
  lead: ["Що ми робимо — і чого", "не робимо ніколи."],
};

export const principles = [
  {
    title: "Захист, а не приховування",
    text: "Ми не працюємо з клієнтами, чиї цілі пов’язані з незаконною діяльністю, і маємо право відмовити без пояснення причин.",
  },
  // TODO(copy): slides 02–05 come from the wireframe; "…" marks cut text.
  {
    title: "Лише ваші дані",
    text: "Ми аналізуємо дані тільки замовника – особи чи компанії і лише за пись…",
  },
  {
    title: "Без операцій із вашими коштами",
    text: "Ми навчаємо й консультуємо, але не здійснюємо транзакцій і не надаємо …",
  },
  {
    title: "Мінімум даних про вас",
    text: "Збираємо лише потрібне; угода про нерозголошення — за запитом",
  },
  {
    title: "Чесні обіцянки",
    text: "Ми не обіцяємо повної анонімності. Безпека залежить від вашої моделі з…",
  },
];

export const principlesCommand = "$ omnisafe Principles --free-call";

export const faqHeading = {
  title: "ЧАСТІ ПИТАННЯ_",
  lead: ["Не знайшли відповіді?", "Напишіть — відповімо особисто"],
};

// TODO(copy): questions and answers come from the wireframe; "…" marks cut text.
export const faq = [
  {
    q: "Чи це законно?",
    a: "Так. Інструменти, які ми налаштовуємо, є легальним програмним забезпеч…",
  },
  {
    q: "Чи потрібно розкривати особисті дані?",
    a: "Лише мінімум, потрібний для роботи. Звертатися можна й під псевдонімом",
  },
  {
    q: "Чи можна працювати дистанційно?",
    a: "Формат залежить від напрямку: частину роботи можна виконати дистанційн…",
  },
  {
    q: "Скільки це коштує?",
    a: "Вартість залежить від напрямку й обсягу. Після безкоштовної розмови ви…",
  },
  {
    q: "Що буде з моїми даними після завершення?",
    a: "Ми зберігаємо мінімум і видаляємо дані клієнта після завершення проєкт…",
  },
];

export const contact = {
  // TODO(copy): heading text was not readable from Figma yet.
  title: "Консультація_",
  // TODO(copy): cut at 70 characters.
  lead: "Коротка безкоштовна розмова: ви розповідаєте про ситуацію, без зайвих …",
  channels: [
    // TODO(link): replace with the real Signal username link.
    { name: "Signal", handle: "@omnisafe", href: "#" },
    { name: "Telegram", handle: "@omnisafe_group", href: "https://t.me/omnisafe_group" },
  ],
};

export const footer = {
  copyright: "© 2027 --OMNISAFE SECURITY GROUP",
  links: [
    { label: "Privacy and Cookies", href: "#" },
    { label: "Terms of use", href: "#" },
  ],
};
