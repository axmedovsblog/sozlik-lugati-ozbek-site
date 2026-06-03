import type { Language } from "@/i18n/translations";

export interface PdfLibraryItem {
  letter: string;
  title: string;
  file: string;
  size: string;
}

export interface PdfLibraryCopy {
  title: string;
  description: string;
  placementTitle: string;
  placementDescription: string;
  placementPathLabel: string;
  placementValue: string;
  namingLabel: string;
  letterLabel: string;
  openCta: string;
}

export const pdfLibraryPageLabels: Record<Language, string> = {
  uz: "PDF lug'atlar",
  en: "PDF library",
  ru: "PDF \u0441\u043B\u043E\u0432\u0430\u0440\u0438",
};

export const pdfLibraryCopies: Record<Language, PdfLibraryCopy> = {
  uz: {
    title: "Harflar bo'yicha PDF lug'atlar",
    description: "Bu bo'limda har bir harf kesimida tayyorlangan PDF lug'at fayllari jamlanadi.",
    placementTitle: "Yuklab olish haqida",
    placementDescription:
      "Quyidagi ro'yxatda har bir harf uchun alohida PDF fayl mavjud. Kerakli faylni tanlab, bir bosishda qurilmangizga yuklab olishingiz mumkin.",
    placementPathLabel: "Yuklab olish usuli",
    placementValue: "Bir bosishda yuklab olish",
    namingLabel: "Mavjud fayllar",
    letterLabel: "Harf",
    openCta: "Yuklab olish",
  },
  en: {
    title: "PDF dictionaries by letter",
    description: "This section collects PDF dictionary files prepared for each letter.",
    placementTitle: "About downloads",
    placementDescription:
      "Each card below belongs to a separate letter PDF. Select the needed file and download it directly to your device.",
    placementPathLabel: "Download mode",
    placementValue: "Direct file download",
    namingLabel: "Available files",
    letterLabel: "Letter",
    openCta: "Download",
  },
  ru: {
    title: "PDF-\u0441\u043B\u043E\u0432\u0430\u0440\u0438 \u043F\u043E \u0431\u0443\u043A\u0432\u0430\u043C",
    description:
      "\u0412 \u044D\u0442\u043E\u043C \u0440\u0430\u0437\u0434\u0435\u043B\u0435 \u0441\u043E\u0431\u0440\u0430\u043D\u044B PDF-\u0444\u0430\u0439\u043B\u044B \u0441\u043B\u043E\u0432\u0430\u0440\u0435\u0439, \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u043F\u043E \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C \u0431\u0443\u043A\u0432\u0430\u043C.",
    placementTitle:
      "\u041E \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435",
    placementDescription:
      "\u041A\u0430\u0436\u0434\u0430\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043D\u0438\u0436\u0435 \u0441\u0432\u044F\u0437\u0430\u043D\u0430 \u0441 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C PDF-\u0444\u0430\u0439\u043B\u043E\u043C \u043F\u043E \u0431\u0443\u043A\u0432\u0435. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0443\u0436\u043D\u044B\u0439 \u0444\u0430\u0439\u043B \u0438 \u0441\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u0435\u0433\u043E \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E.",
    placementPathLabel:
      "\u0420\u0435\u0436\u0438\u043C \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438",
    placementValue:
      "\u041F\u0440\u044F\u043C\u0430\u044F \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0444\u0430\u0439\u043B\u0430",
    namingLabel:
      "\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0435 \u0444\u0430\u0439\u043B\u044B",
    letterLabel: "\u0411\u0443\u043A\u0432\u0430",
    openCta: "\u0421\u043A\u0430\u0447\u0430\u0442\u044C",
  },
};

export const pdfLibraryItems: PdfLibraryItem[] = [
  {
    letter: "A",
    title: "Aa.pdf",
    file: "pdfs/pdf-lugatlar/Aa.pdf",
    size: "73.65 MB",
  },
  {
    letter: "B",
    title: "Bb.pdf",
    file: "pdfs/pdf-lugatlar/Bb.pdf",
    size: "51.22 MB",
  },
  {
    letter: "Ch",
    title: "Chch.pdf",
    file: "pdfs/pdf-lugatlar/Chch.pdf",
    size: "64.51 MB",
  },
  {
    letter: "D",
    title: "Dd.pdf",
    file: "pdfs/pdf-lugatlar/Dd.pdf",
    size: "93.56 MB",
  },
  {
    letter: "E",
    title: "Ee.pdf",
    file: "pdfs/pdf-lugatlar/Ee.pdf",
    size: "34.30 MB",
  },
  {
    letter: "F",
    title: "Ff.pdf",
    file: "pdfs/pdf-lugatlar/Ff.pdf",
    size: "32.95 MB",
  },
  {
    letter: "G",
    title: "Gg.pdf",
    file: "pdfs/pdf-lugatlar/Gg.pdf",
    size: "42.40 MB",
  },
  {
    letter: "G'",
    title: "G'g'.pdf",
    file: "pdfs/pdf-lugatlar/G'g'.pdf",
    size: "25.42 MB",
  },
  {
    letter: "H",
    title: "Hh.pdf",
    file: "pdfs/pdf-lugatlar/Hh.pdf",
    size: "73.62 MB",
  },
  {
    letter: "I",
    title: "Ii.pdf",
    file: "pdfs/pdf-lugatlar/Ii.pdf",
    size: "59.32 MB",
  },
  {
    letter: "J",
    title: "Jj.pdf",
    file: "pdfs/pdf-lugatlar/Jj.pdf",
    size: "39.34 MB",
  },
  {
    letter: "K",
    title: "Kk.pdf",
    file: "pdfs/pdf-lugatlar/Kk.pdf",
    size: "32.86 MB",
  },
  {
    letter: "L",
    title: "Ll.pdf",
    file: "pdfs/pdf-lugatlar/Ll.pdf",
    size: "23.12 MB",
  },
  {
    letter: "M",
    title: "Mm.pdf",
    file: "pdfs/pdf-lugatlar/Mm.pdf",
    size: "22.42 MB",
  },
  {
    letter: "N",
    title: "Nn.pdf",
    file: "pdfs/pdf-lugatlar/Nn.pdf",
    size: "38.06 MB",
  },
  {
    letter: "O",
    title: "Oo.pdf",
    file: "pdfs/pdf-lugatlar/Oo.pdf",
    size: "77.22 MB",
  },
  {
    letter: "O'",
    title: "O'o'.pdf",
    file: "pdfs/pdf-lugatlar/O'o'.pdf",
    size: "39.88 MB",
  },
  {
    letter: "P",
    title: "Pp.pdf",
    file: "pdfs/pdf-lugatlar/Pp.pdf",
    size: "87.15 MB",
  },
  {
    letter: "Q",
    title: "Qq.pdf",
    file: "pdfs/pdf-lugatlar/Qq.pdf",
    size: "35.38 MB",
  },
  {
    letter: "R",
    title: "Rr.pdf",
    file: "pdfs/pdf-lugatlar/Rr.pdf",
    size: "43.37 MB",
  },
  {
    letter: "S",
    title: "Ss.pdf",
    file: "pdfs/pdf-lugatlar/Ss.pdf",
    size: "49.14 MB",
  },
  {
    letter: "Sh",
    title: "Shsh.pdf",
    file: "pdfs/pdf-lugatlar/Shsh.pdf",
    size: "56.91 MB",
  },
  {
    letter: "T",
    title: "Tt.pdf",
    file: "pdfs/pdf-lugatlar/Tt.pdf",
    size: "72.99 MB",
  },
  {
    letter: "U",
    title: "Uu.pdf",
    file: "pdfs/pdf-lugatlar/Uu.pdf",
    size: "37.94 MB",
  },
  {
    letter: "V",
    title: "Vv.pdf",
    file: "pdfs/pdf-lugatlar/Vv.pdf",
    size: "26.77 MB",
  },
  {
    letter: "X",
    title: "Xx.pdf",
    file: "pdfs/pdf-lugatlar/Xx.pdf",
    size: "45.43 MB",
  },
  {
    letter: "Y",
    title: "Yy.pdf",
    file: "pdfs/pdf-lugatlar/Yy.pdf",
    size: "85.41 MB",
  },
  {
    letter: "Z",
    title: "Zz.pdf",
    file: "pdfs/pdf-lugatlar/Zz.pdf",
    size: "30.28 MB",
  },
];
