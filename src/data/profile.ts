export const authorProfile = {
  name: "Sobirova Gulshana Faxriddinovna",
  telegram: "@gulshan_lingvolady",
  telegramUrl: "https://t.me/gulshan_lingvolady",
  email: "gulshan.lingvolady@gmail.com",
  emailUrl: "mailto:gulshan.lingvolady@gmail.com",
  phone: "+998-88-193-93-33",
  phoneUrl: "tel:+998881939333",
};

export interface ResourceItem {
  title: string;
  format: string;
  meta: string;
  file: string;
  pages?: string;
  startPage?: number;
}

export const literatureItems: ResourceItem[] = [
  {
    title: "Tohir Malik. Shaytanat (birinchi kitob)",
    format: "PDF",
    meta: "1.50 MB",
    file: "pdfs/asarlar/Tohir Malik. Shaytanat (birinchi kitob).pdf",
  },
  {
    title: "Tohir Malik. Shaytanat (ikkinchi kitob)",
    format: "PDF",
    meta: "1.51 MB",
    file: "pdfs/asarlar/Tohir Malik. Shaytanat (ikkinchi kitob).pdf",
  },
  {
    title: "Tohir Malik. Shaytanat (uchinchi kitob)",
    format: "PDF",
    meta: "1.52 MB",
    file: "pdfs/asarlar/Tohir Malik. Shaytanat (uchinchi kitob).pdf",
  },
  {
    title: "Tohir Malik. Shaytanat (to'rtinchi kitob)",
    format: "PDF",
    meta: "1.90 MB",
    file: "pdfs/asarlar/Tohir Malik. Shaytanat (to'rtinchi kitob).pdf",
  },
  {
    title: "Shaytanat (1-4-kitoblar)",
    format: "APK",
    meta: "3.03 MB",
    file: "pdfs/asarlar/Shaytanat (1-4-kitoblar)_1.0.apk",
  },
  {
    title: "Alvido bolalik",
    format: "PDF",
    meta: "647.5 KB",
    file: "pdfs/asarlar/''Alvido bolalik''.pdf",
  },
  {
    title: "Erkin Vohidov. So'z latofati",
    format: "PDF",
    meta: "9.22 MB",
    file: "pdfs/asarlar/Erkin Vohidov. So'z latofati [@e_kutubxona].pdf",
  },
];

export const articleItems: ResourceItem[] = [
  {
    title: "Filologik tadqiqotlar 2025, 2.1",
    format: "PDF",
    meta: "3.39 MB",
    file: "pdfs/maqolalar/Filologik tadqiqotlar 2025_2.1 (1).pdf",
    pages: "61-65-betlar",
    startPage: 61,
  },
  {
    title: "Filologik tadqiqotlar 2025, 4-son (3-4)",
    format: "PDF",
    meta: "2.95 MB",
    file: "pdfs/maqolalar/Filologik tadqiqotlar 2025_4. 3-4.pdf",
    pages: "71-75-betlar",
    startPage: 71,
  },
  {
    title: "maqolam",
    format: "PDF",
    meta: "663.2 KB",
    file: "pdfs/maqolalar/maqolam.pdf",
  },
  {
    title: "Ilm-fan muammolari tadqiqotchilar talqinida (89-91-betlar)",
    format: "PDF",
    meta: "10.96 MB",
    file: "pdfs/maqolalar/“Ilm_fan_muammolari_tadqiqotchilar_talqinida”_mavzusidagi_respublika.pdf",
    pages: "89-91-betlar",
    startPage: 89,
  },
  {
    title: "Ilm-fan muammolari tadqiqotchilar talqinida",
    format: "PDF",
    meta: "10.96 MB",
    file: "pdfs/maqolalar/“Ilm_fan_muammolari_tadqiqotchilar_talqinida”_mavzusidagi_respublika.pdf",
    pages: "99-102-betlar",
    startPage: 99,
  },
];
