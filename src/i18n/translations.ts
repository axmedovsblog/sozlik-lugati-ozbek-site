import type { GroupType } from "@/data/dictionary"

export type Language = "uz" | "en" | "ru";
type ExpressiveLevel = "quyi" | "o'rta" | "yuqori";
type PartOfSpeech = "ot" | "sifat" | "sheva";
type Origin = "o'zbek" | "rus" | "fors" | "arab" | "ingliz" | "turk" | "mo'g'ul";

interface AbbreviationItem {
  short: string;
  full: string;
  description?: string;
}

export interface Translation {
  common: {
    siteTitle: string;
    siteSubtitle: string;
    menu: string;
    close: string;
  };
  header: {
    languageLabel: string;
    sectionsLabel: string;
    pages: {
      home: string;
      dictionary: string;
      statistics: string;
      preface: string;
      abbreviations: string;
      pdfLibrary?: string;
    };
    sections: {
      intro: string;
      overview: string;
      groups: string;
    };
  };
  home: {
    heroTitle: string;
    heroDescription: string;
    authorLabel: string;
    authorName: string;
    searchPlaceholder?: string;
    searchButton?: string;
    primaryCta: string;
    secondaryCta: string;
    stats: {
      totalWords: string;
      groups: string;
      sourceLanguages: string;
      examples: string;
    };
    overviewEyebrow: string;
    overviewTitle: string;
    overviewDescription: string;
    overviewCards: Array<{
      title: string;
      description: string;
    }>;
    groupsTitle: string;
    groupsDescription: string;
    groupCount: (count: number) => string;
    literatureEyebrow: string;
    literatureTitle: string;
    literatureDescription: string;
  };
  dictionary: {
    title: string;
    description: string;
    searchPlaceholder: string;
    allGroups: string;
    allLevels: string;
    foundCount: (count: number) => string;
    emptyTitle: string;
    emptyDescription: string;
    levels: Record<ExpressiveLevel, string>;
    levelDescriptions: Record<ExpressiveLevel, string>;
    fields: {
      definition: string;
      examples: string;
      expressiveLevel: string;
      origin: string;
    };
    partsOfSpeech: Record<PartOfSpeech, string>;
    origins: Record<Origin, string>;
    dialogDefinitionSuffix: string;
  };
  statistics: {
    title: string;
    cards: {
      byGroup: string;
      expressiveLevel: string;
      origin: string;
      partsOfSpeech: string;
    };
    tooltipWords: (count: number) => string;
  };
  preface: {
    title: string;
    paragraphs: string[];
  };
  abbreviations: {
    title: string;
    items: AbbreviationItem[];
  };
  library?: {
    title: string;
    description: string;
    placementTitle: string;
    placementDescription: string;
    placementPathLabel: string;
    placementValue: string;
    namingLabel: string;
    letterLabel: string;
    openCta: string;
  };
  accessGate?: {
    eyebrow: string;
    title: string;
    description: string;
    usernameLabel: string;
    usernamePlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    submitLabel: string;
    errorInvalid: string;
  };
  footer: {
    rightsTitle: string;
    advisorTitle: string;
    rightsDescription: string;
    articlesTitle: string;
    contactTitle: string;
    articlePagesLabel?: string;
    viewLabel?: string;
    telegramLabel: string;
    emailLabel: string;
    phoneLabel: string;
    copyright: (year: number) => string;
  };
  notFound: {
    description: string;
    cta: string;
  };
  groups: Record<GroupType, string>;
  groupShort: Record<GroupType, string>;
}

export const defaultLanguage: Language = "uz";

export const languageOptions: Array<{ value: Language; label: string }> = [
  { value: "uz", label: "O'zbek" },
  { value: "en", label: "English" },
  { value: "ru", label: "Русский" },
];

export const isLanguage = (value: string): value is Language =>
  languageOptions.some((option) => option.value === value);

export const translations: Record<Language, Translation> = {
  uz: {
    common: {
      siteTitle: "Haqoratli so'zlar",
      siteSubtitle: "Izohli lug'at",
      menu: "Menyu",
      close: "Yopish",
    },
    header: {
      languageLabel: "Til",
      sectionsLabel: "Bosh sahifa bo'limlari",
      pages: {
        home: "Bosh sahifa",
        dictionary: "Lug'at",
        statistics: "Statistika",
        preface: "So'zboshi",
        abbreviations: "Qisqartmalar",
        pdfLibrary: "PDF lug'atlar",
      },
      sections: {
        intro: "Kirish",
        overview: "Tuzilishi",
        groups: "Guruhlar",
      },
    },
    home: {
      heroTitle: "O'zbek tili haqoratli so'zlar izohli lug'ati",
      heroDescription: "Ilmiy-lingvistik tadqiqot asosida tuzilgan maxsus lug'at",
      authorLabel: "Muallif",
      authorName: "Gulshana Sobirova",
      searchPlaceholder: "Lug'atdan so'z qidiring (masalan: it, nodon, shallaqi...)",
      searchButton: "Qidirish",
      primaryCta: "Lug'atni ko'rish",
      secondaryCta: "Statistikani ko'rish",
      stats: {
        totalWords: "Jami so'zlar",
        groups: "Guruhlar",
        sourceLanguages: "Manba tillar",
        examples: "Misollar",
      },
      overviewEyebrow: "Loyiha haqida",
      overviewTitle: "Lug'at tarkibi va foydalanish yo'nalishi",
      overviewDescription:
        "Bosh sahifadagi bo'limlar lug'atning ilmiy maqsadi, tuzilishi va tarkibiy guruhlarini tez ko'rib chiqishga yordam beradi.",
      overviewCards: [
        {
          title: "Ilmiy yondashuv",
          description: "Materiallar haqoratli birliklarni targ'ib qilish uchun emas, balki ularni tilshunoslik nuqtai nazaridan tahlil qilish uchun jamlangan.",
        },
        {
          title: "Tartibli tuzilma",
          description: "Lug'at birliklari guruh, ekspressiv daraja va kelib chiqishi bo'yicha saralab ko'rsatiladi.",
        },
        {
          title: "Qulay navigatsiya",
          description: "Navbar, bo'lim anchorlari va sahifalar kesimidagi o'tishlar kerakli mazmunga tez yetib borishga yordam beradi.",
        },
      ],
      groupsTitle: "Guruhlar",
      groupsDescription: "Asosiy leksik qatlamlar bo'yicha lug'at bo'limlari quyidagicha ajratilgan.",
      groupCount: (count) => `${count} ta so'z`,
      literatureEyebrow: "Adabiyotlar",
      literatureTitle: "Badiiy va ilmiy adabiyotlar",
      literatureDescription: "Lug'at mazmuni bilan uyg'un o'qish uchun tavsiya etilgan adabiyot va asarlar ro'yxati.",
    },
    dictionary: {
      title: "Haqoratli so'zlar lug'ati",
      description: "Lug'at birliklari ilmiy manbaga sodiqlik sabab asli o'zbek shaklida berilgan.",
      searchPlaceholder: "So'z qidiring...",
      allGroups: "Barcha guruhlar",
      allLevels: "Barcha darajalar",
      foundCount: (count) => `${count} ta so'z topildi`,
      emptyTitle: "Natija topilmadi",
      emptyDescription: "Qidiruv yoki filtrni o'zgartirib qayta urinib ko'ring.",
      levels: {
        quyi: "Quyi",
        "o'rta": "O'rta",
        yuqori: "Yuqori",
      },
      levelDescriptions: {
        quyi: "Quyi daraja",
        "o'rta": "O'rta daraja",
        yuqori: "Yuqori daraja",
      },
      fields: {
        definition: "Izoh",
        examples: "Misollar",
        expressiveLevel: "Ekspressiv daraja",
        origin: "Kelib chiqishi",
      },
      partsOfSpeech: {
        ot: "ot",
        sifat: "sifat",
        sheva: "sheva",
      },
      origins: {
        "o'zbek": "o'zbek",
        rus: "rus",
        fors: "fors",
        arab: "arab",
        ingliz: "ingliz",
        turk: "turk",
        "mo'g'ul": "mo'g'ul",
      },
      dialogDefinitionSuffix: "so'zining ta'rifi",
    },
    statistics: {
      title: "Statistika",
      cards: {
        byGroup: "Guruhlar bo'yicha",
        expressiveLevel: "Ekspressiv daraja",
        origin: "Til kelib chiqishi",
        partsOfSpeech: "So'z turkumlari",
      },
      tooltipWords: (count) => `${count} ta so'z`,
    },
    preface: {
      title: "So'zboshi",
      paragraphs: [
        "O'zbek tili haqoratli so'zlar izohli lug'ati o'zbek tilida ishlatilayotgan haqoratli, kamsituvchi va tahqirlovchi so'z hamda iboralarning ilmiy-lingvistik tahlilini o'z ichiga olgan maxsus lug'atdir.",
        "Ushbu lug'at o'zbek tilidagi haqoratli leksikani tizimlashtirish, ularning ma'no qirralarini ochib berish va ekspressiv-emotsional xususiyatlarini tavsiflash maqsadida tuzilgan.",
        "Lug'atda jami 284 ta haqoratli birlik 5 ta asosiy guruhga ajratilgan: hayvon nomlari asosida hosil bo'lgan birliklar, xil-xususiyatni haqoratlovchi birliklar, tashqi ko'rinishni haqoratlovchi birliklar, shevaga xos birliklar va chet tildan o'zlashgan birliklar.",
        "Har bir so'z kartochkasida so'z turkumi, haqoratlilik belgisi, ekspressiv darajasi, kerak bo'lsa kontekstual ko'rsatkichi, izohi va misollari berilgan.",
        "Ushbu lug'at ilmiy-tadqiqot maqsadlarida yaratilgan bo'lib, haqoratli so'zlarni qo'llashga undamaydi, balki ularning tilshunoslik nuqtai nazaridan tahlilini taqdim etadi.",
      ],
    },
    abbreviations: {
      title: "Lug'atda qo'llangan shartli qisqartmalar ro'yxati",
      items: [
        { short: "a.", full: "arab tiliga mansub" },
        { short: "ayn.", full: "aynan, ma'nosi bir xil" },
        { short: "betklf.", full: "mensimaslikni ifodalovchi yoki betakalluf muomalada qo'llanuvchi ibora yoki so'z" },
        { short: "er.", full: "erkaklar nutqiga xos" },
        { short: "yosh.", full: "yoshlar nutqiga tegishli" },
        { short: "f.", full: "fors va tojik tiliga mansub" },
        { short: "haqr.", full: "haqoratni ifodalaydigan so'z va ibora" },
        { short: "kams.", full: "kamsitishni ifodalovchi so'z yoki ibora" },
        { short: "kont.", full: "nutq vaziyatida ko'chma ma'noda qo'llanuvchi" },
        { short: "ot", full: "ot so'z turkumi" },
        { short: "og'za.", full: "og'zaki nutqda faol" },
        { short: "quyi.", full: "quyi ekspressiv daraja" },
        { short: "o'r.", full: "o'rta ekspressiv daraja" },
        { short: "yuq.", full: "yuqori ekspressiv daraja" },
        { short: "r.", full: "rus tiliga mansub" },
        { short: "sf", full: "sifat so'z turkumi" },
        { short: "ing.", full: "ingliz tiliga mansub" },
        { short: "x.q.", full: "xotin-qizlar nutqiga tegishli" },
        { short: "shv.", full: "shevaga xos so'z va ibora" },
      ],
    },
    library: {
      title: "Harflar bo'yicha PDF lug'atlar",
      description: "Bu bo'limda har bir harf kesimida tayyorlangan PDF lug'at fayllari jamlanadi.",
      placementTitle: "Yuklab olish haqida",
      placementDescription: "Quyidagi ro'yxatda har bir harf uchun alohida PDF fayl mavjud. Kerakli faylni tanlab, bir bosishda qurilmangizga yuklab olishingiz mumkin.",
      placementPathLabel: "Yuklab olish usuli",
      placementValue: "Bir bosishda yuklab olish",
      namingLabel: "Mavjud fayllar",
      letterLabel: "Harf",
      openCta: "Yuklab olish",
    },
    accessGate: {
      eyebrow: "Saytga kirish uchun",
      title: "Login va parolni kiriting",
      description: "Saytni ochish uchun bir martalik login va parolni kiriting. To'g'ri kirilgach ushbu qurilmada qayta so'ralmaydi.",
      usernameLabel: "Login",
      usernamePlaceholder: "Loginni kiriting",
      passwordLabel: "Parol",
      passwordPlaceholder: "Parolni kiriting",
      submitLabel: "Kirish",
      errorInvalid: "Login yoki parol noto'g'ri. Qayta urinib ko'ring.",
    },
    footer: {
      rightsTitle: "Mualliflik huquqi",
      advisorTitle: "Ilmiy rahbar",
      rightsDescription: "Ushbu sayt shaxsiy mualliflik loyihasi bo'lib, undagi materiallar va taqdimot huquqlari muallifning o'ziga tegishli.",
      articlesTitle: "Maqolalar",
      contactTitle: "Aloqa",
      articlePagesLabel: "Muallif maqolasi",
      viewLabel: "Ko'rish",
      telegramLabel: "Telegram",
      emailLabel: "Gmail",
      phoneLabel: "Telefon",
      copyright: (year) => `(c) ${year}. Barcha huquqlar himoyalangan.`,
    },
    notFound: {
      description: "Kechirasiz, siz izlagan sahifa topilmadi.",
      cta: "Bosh sahifaga qaytish",
    },
    groups: {
      hayvon: "Hayvon nomlari asosida haqoratli birliklar",
      "xil-xususiyat": "Xil-xususiyatni haqoratlovchi birliklar",
      tashqi: "Tashqi ko'rinishni haqoratlovchi birliklar",
      sheva: "Shevaga xos haqoratli birliklar",
      "chet-til": "Chet tildan o'zlashgan haqoratli birliklar",
    },
    groupShort: {
      hayvon: "Hayvon asosida",
      "xil-xususiyat": "Xil-xususiyat",
      tashqi: "Tashqi ko'rinish",
      sheva: "Sheva",
      "chet-til": "Chet til",
    },
  },
  en: {
    common: {
      siteTitle: "Offensive Terms",
      siteSubtitle: "Annotated Dictionary",
      menu: "Menu",
      close: "Close",
    },
    header: {
      languageLabel: "Language",
      sectionsLabel: "Homepage sections",
      pages: {
        home: "Home",
        dictionary: "Dictionary",
        statistics: "Statistics",
        preface: "Preface",
        abbreviations: "Abbreviations",
        pdfLibrary: "PDF library",
      },
      sections: {
        intro: "Intro",
        overview: "Structure",
        groups: "Groups",
      },
    },
    home: {
      heroTitle: "Annotated Dictionary of Offensive Words in Uzbek",
      heroDescription: "A specialized dictionary compiled on the basis of linguistic research",
      authorLabel: "Author",
      authorName: "Gulshana Sobirova",
      searchPlaceholder: "Search the dictionary (for example: it, nodon, shallaqi...)",
      searchButton: "Search",
      primaryCta: "Open dictionary",
      secondaryCta: "View statistics",
      stats: {
        totalWords: "Total entries",
        groups: "Groups",
        sourceLanguages: "Source languages",
        examples: "Examples",
      },
      overviewEyebrow: "About the project",
      overviewTitle: "Dictionary structure and usage",
      overviewDescription:
        "The homepage sections give a quick overview of the academic purpose, internal structure, and lexical groups included in the dictionary.",
      overviewCards: [
        {
          title: "Academic framing",
          description: "The material is collected for linguistic analysis and documentation, not for promoting offensive language.",
        },
        {
          title: "Organized corpus",
          description: "Entries are grouped and filtered by semantic group, expressive level, and language origin.",
        },
        {
          title: "Simple navigation",
          description: "Page links, homepage anchors, and quick transitions help readers reach the needed section faster.",
        },
      ],
      groupsTitle: "Groups",
      groupsDescription: "The main lexical layers of the dictionary are divided into the following sections.",
      groupCount: (count) => `${count} words`,
      literatureEyebrow: "Literature",
      literatureTitle: "Featured literary and academic works",
      literatureDescription: "A short reading list of literary and reference materials related to the theme and context of the project.",
    },
    dictionary: {
      title: "Dictionary of offensive words",
      description: "Entries are kept in their original Uzbek form to preserve source accuracy.",
      searchPlaceholder: "Search a word...",
      allGroups: "All groups",
      allLevels: "All levels",
      foundCount: (count) => `${count} words found`,
      emptyTitle: "No results found",
      emptyDescription: "Try changing the search query or filters.",
      levels: {
        quyi: "Low",
        "o'rta": "Medium",
        yuqori: "High",
      },
      levelDescriptions: {
        quyi: "Low level",
        "o'rta": "Medium level",
        yuqori: "High level",
      },
      fields: {
        definition: "Definition",
        examples: "Examples",
        expressiveLevel: "Expressive level",
        origin: "Origin",
      },
      partsOfSpeech: {
        ot: "noun",
        sifat: "adjective",
        sheva: "dialect",
      },
      origins: {
        "o'zbek": "Uzbek",
        rus: "Russian",
        fors: "Persian",
        arab: "Arabic",
        ingliz: "English",
        turk: "Turkish",
        "mo'g'ul": "Mongolian",
      },
      dialogDefinitionSuffix: "word definition",
    },
    statistics: {
      title: "Statistics",
      cards: {
        byGroup: "By groups",
        expressiveLevel: "Expressive level",
        origin: "Language origin",
        partsOfSpeech: "Parts of speech",
      },
      tooltipWords: (count) => `${count} words`,
    },
    preface: {
      title: "Preface",
      paragraphs: [
        "This annotated dictionary of offensive words in Uzbek is a specialized resource that presents a linguistic analysis of insulting, degrading, and derogatory lexical units used in Uzbek.",
        "The dictionary was compiled to systematize offensive vocabulary in Uzbek, clarify its semantic nuances, and describe its expressive and emotional features.",
        "The 284 units in the corpus are divided into five major groups: animal-based insults, trait-related insults, appearance-related insults, dialectal insults, and borrowed insults.",
        "Each entry card includes part of speech, offensiveness marker, expressive level, contextual note when relevant, a definition, and sample usages.",
        "The resource was created for research purposes and does not encourage the use of offensive language; instead, it offers a linguistic reading of the material.",
      ],
    },
    abbreviations: {
      title: "Abbreviations",
      items: [
        { short: "ot.", full: "noun", description: "Part of speech marker for nouns." },
        { short: "sifat", full: "adjective", description: "Part of speech marker for adjectives." },
        { short: "haqr.", full: "offensive", description: "Marks a unit as insulting, derogatory, or demeaning." },
        { short: "quyi", full: "low expressive level", description: "A comparatively mild expressive level often found in everyday speech." },
        { short: "o'r.", full: "medium expressive level", description: "A unit with a medium expressive intensity." },
        { short: "yuq.", full: "high expressive level", description: "A strongly offensive or sharply evaluative unit." },
        { short: "kont.", full: "contextual", description: "A unit whose offensive tone depends on context or figurative use." },
        { short: "sheva", full: "dialect word", description: "A unit characteristic of a regional dialect." },
      ],
    },
    library: {
      title: "PDF dictionaries by letter",
      description: "This section collects PDF dictionary files prepared for each letter.",
      placementTitle: "About downloads",
      placementDescription: "Each card below belongs to a separate letter PDF. Select the needed file and download it directly to your device.",
      placementPathLabel: "Download mode",
      placementValue: "Direct file download",
      namingLabel: "Available files",
      letterLabel: "Letter",
      openCta: "Download",
    },
    accessGate: {
      eyebrow: "Site access",
      title: "Enter login and password",
      description: "To open the website, enter the shared login and password once. After successful access, this device will not be asked again.",
      usernameLabel: "Login",
      usernamePlaceholder: "Enter login",
      passwordLabel: "Password",
      passwordPlaceholder: "Enter password",
      submitLabel: "Enter",
      errorInvalid: "The login or password is incorrect. Please try again.",
    },
    footer: {
      rightsTitle: "Copyright",
      advisorTitle: "Academic Advisor",
      rightsDescription: "This website is a personal author project, and the presented materials and publication rights belong to the author.",
      articlesTitle: "Articles",
      contactTitle: "Contact",
      articlePagesLabel: "Author pages",
      viewLabel: "View",
      telegramLabel: "Telegram",
      emailLabel: "Gmail",
      phoneLabel: "Phone",
      copyright: (year) => `(c) ${year}. All rights reserved.`,
    },
    notFound: {
      description: "Sorry, the page you are looking for could not be found.",
      cta: "Return to home",
    },
    groups: {
      hayvon: "Animal-based offensive units",
      "xil-xususiyat": "Trait-related offensive units",
      tashqi: "Appearance-related offensive units",
      sheva: "Dialect-specific offensive units",
      "chet-til": "Borrowed offensive units",
    },
    groupShort: {
      hayvon: "Animal-based",
      "xil-xususiyat": "Traits",
      tashqi: "Appearance",
      sheva: "Dialect",
      "chet-til": "Loanwords",
    },
  },
  ru: {
    common: {
      siteTitle: "Оскорбительные Слова",
      siteSubtitle: "Толковый Словарь",
      menu: "Меню",
      close: "Закрыть",
    },
    header: {
      languageLabel: "Язык",
      sectionsLabel: "Разделы главной страницы",
      pages: {
        home: "Главная",
        dictionary: "Словарь",
        statistics: "Статистика",
        preface: "Предисловие",
        abbreviations: "Сокращения",
      },
      sections: {
        intro: "Введение",
        overview: "Структура",
        groups: "Группы",
      },
    },
    home: {
      heroTitle: "Толковый словарь оскорбительных слов узбекского языка",
      heroDescription: "Специализированный словарь, подготовленный на основе лингвистического исследования",
      authorLabel: "Автор",
      authorName: "Gulshana Sobirova",
      primaryCta: "Открыть словарь",
      secondaryCta: "Смотреть статистику",
      stats: {
        totalWords: "Всего единиц",
        groups: "Группы",
        sourceLanguages: "Языки-источники",
        examples: "Примеры",
      },
      overviewEyebrow: "О проекте",
      overviewTitle: "Структура словаря и логика использования",
      overviewDescription:
        "Разделы на главной странице помогают быстро познакомиться с научной целью проекта, устройством словаря и его основными лексическими группами.",
      overviewCards: [
        {
          title: "Научная рамка",
          description: "Материал собран не для популяризации оскорбительной лексики, а для ее лингвистического анализа и описания.",
        },
        {
          title: "Упорядоченный корпус",
          description: "Единицы показаны по группам, уровням экспрессивности и происхождению, чтобы работать с материалом было проще.",
        },
        {
          title: "Удобная навигация",
          description: "Навбар, якорные ссылки главной страницы и переходы между разделами ускоряют доступ к нужному содержанию.",
        },
      ],
      groupsTitle: "Группы",
      groupsDescription: "Основные лексические пласты словаря распределены по следующим разделам.",
      groupCount: (count) => `${count} слов`,
      literatureEyebrow: "Литература",
      literatureTitle: "Художественные и научные источники",
      literatureDescription: "Краткий список литературы и материалов, связанных с темой и контекстом проекта.",
    },
    dictionary: {
      title: "Словарь оскорбительных слов",
      description: "Словарные единицы сохранены в исходной узбекской форме для точности источника.",
      searchPlaceholder: "Поиск слова...",
      allGroups: "Все группы",
      allLevels: "Все уровни",
      foundCount: (count) => `Найдено слов: ${count}`,
      emptyTitle: "Ничего не найдено",
      emptyDescription: "Попробуйте изменить поиск или фильтры.",
      levels: {
        quyi: "Низкий",
        "o'rta": "Средний",
        yuqori: "Высокий",
      },
      levelDescriptions: {
        quyi: "Низкий уровень",
        "o'rta": "Средний уровень",
        yuqori: "Высокий уровень",
      },
      fields: {
        definition: "Толкование",
        examples: "Примеры",
        expressiveLevel: "Уровень экспрессивности",
        origin: "Происхождение",
      },
      partsOfSpeech: {
        ot: "существительное",
        sifat: "прилагательное",
        sheva: "диалект",
      },
      origins: {
        "o'zbek": "узбекский",
        rus: "русский",
        fors: "персидский",
        arab: "арабский",
        ingliz: "английский",
        turk: "тюркский",
        "mo'g'ul": "монгольский",
      },
      dialogDefinitionSuffix: "толкование слова",
    },
    statistics: {
      title: "Статистика",
      cards: {
        byGroup: "По группам",
        expressiveLevel: "Уровень экспрессивности",
        origin: "Языковое происхождение",
        partsOfSpeech: "Части речи",
      },
      tooltipWords: (count) => `${count} слов`,
    },
    preface: {
      title: "Предисловие",
      paragraphs: [
        "Толковый словарь оскорбительных слов узбекского языка представляет собой специализированный ресурс, включающий научно-лингвистический анализ оскорбительных, уничижительных и унижающих слов и выражений, используемых в узбекском языке.",
        "Словарь составлен для систематизации оскорбительной лексики узбекского языка, выявления ее смысловых оттенков и описания экспрессивно-эмоциональных особенностей.",
        "Корпус из 284 единиц разделен на пять основных групп: оскорбления на основе названий животных, оскорбления по чертам характера, по внешности, диалектные единицы и заимствованные единицы.",
        "Каждая карточка содержит часть речи, маркер оскорбительности, уровень экспрессивности, при необходимости контекстуальную помету, толкование и примеры употребления.",
        "Словарь создан для научно-исследовательских целей и не призывает к употреблению оскорбительной лексики, а предлагает ее лингвистический анализ.",
      ],
    },
    abbreviations: {
      title: "Сокращения",
      items: [
        { short: "ot.", full: "существительное", description: "Помета части речи для существительных." },
        { short: "sifat", full: "прилагательное", description: "Помета части речи для прилагательных." },
        { short: "haqr.", full: "оскорбительное", description: "Обозначает единицу как оскорбительную, уничижительную или унижающую." },
        { short: "quyi", full: "низкий уровень экспрессивности", description: "Сравнительно мягкий уровень экспрессивности, часто встречающийся в повседневной речи." },
        { short: "o'r.", full: "средний уровень экспрессивности", description: "Единица со средней степенью экспрессивного воздействия." },
        { short: "yuq.", full: "высокий уровень экспрессивности", description: "Сильная оскорбительная или резко оценочная единица." },
        { short: "kont.", full: "контекстуальное", description: "Оскорбительный оттенок проявляется в зависимости от контекста или переносного употребления." },
        { short: "sheva", full: "диалектное слово", description: "Единица, характерная для определенного регионального говора." },
      ],
    },
    footer: {
      rightsTitle: "Авторские права",
      advisorTitle: "Научный руководитель",
      rightsDescription: "Этот сайт является личным авторским проектом, а представленные материалы и права на публикацию принадлежат автору.",
      articlesTitle: "Статьи",
      contactTitle: "Контакты",
      telegramLabel: "Telegram",
      emailLabel: "Gmail",
      phoneLabel: "Телефон",
      copyright: (year) => `(c) ${year}. Все права защищены.`,
    },
    notFound: {
      description: "К сожалению, запрошенная страница не найдена.",
      cta: "Вернуться на главную",
    },
    groups: {
      hayvon: "Оскорбительные единицы на основе названий животных",
      "xil-xususiyat": "Оскорбительные единицы по чертам характера",
      tashqi: "Оскорбительные единицы по внешности",
      sheva: "Диалектные оскорбительные единицы",
      "chet-til": "Заимствованные оскорбительные единицы",
    },
    groupShort: {
      hayvon: "Животные",
      "xil-xususiyat": "Черты",
      tashqi: "Внешность",
      sheva: "Диалекты",
      "chet-til": "Заимствования",
    },
  },
};
