export interface Abbreviation {
  short: string;
  full: string;
  description: string;
}

export const abbreviations: Abbreviation[] = [
  { short: "ot.", full: "ot", description: "So'z turkumi — ot (narsa, predmet, tushuncha nomlari)" },
  { short: "sifat", full: "sifat", description: "So'z turkumi — sifat (xususiyat, belgi bildiruvchi so'zlar)" },
  { short: "haqr.", full: "haqoratli", description: "Haqoratli, kamsituvchi, tahqirlovchi so'z ekanligi belgisi" },
  { short: "quyi", full: "quyi ekspressiv daraja", description: "Eng past ekspressiv darajadagi haqoratli so'z — kundalik nutqda keng ishlatiladi" },
  { short: "o'r.", full: "o'rta ekspressiv daraja", description: "O'rtacha kuchli ekspressiv darajadagi haqoratli so'z" },
  { short: "yuq.", full: "yuqori ekspressiv daraja", description: "Eng kuchli ekspressiv darajadagi haqoratli so'z — og'ir tahqir sifatida ishlatiladi" },
  { short: "kont.", full: "kontekstual", description: "Kontekstga bog'liq — so'z kinoyaviy yoki majoziy ma'noda haqoratli bo'ladi" },
  { short: "sheva", full: "sheva so'zi", description: "Ma'lum hududiy shevaga xos bo'lgan so'z" },
];
