export interface PrefaceHighlight {
  title: string;
  description: string;
}

export interface PrefaceSection {
  title: string;
  paragraphs: string[];
}

export const prefaceLead =
  "O'zbek tilida haqoratli so'zlarni izohli lug'at shaklida tartibga solish masalasi ilk bor ko'tarilmoqda. Bu ishning o'zi tilshunoslikda yangilik bo'lib, jamiyat uchun ham katta ahamiyatga ega. Chunki til insonlar o'rtasidagi eng muhim aloqa vositasi, nutq madaniyati esa jamiyatning umumiy madaniyat darajasini belgilovchi ko'zgudir. Nutq madaniyatini buzuvchi, inson sha'ni va qadr-qimmatiga zarar yetkazuvchi haqoratli so'zlarni ilmiy jihatdan o'rganish va tartibga solish bugungi kunning dolzarb vazifasiga aylangan.";

export const prefaceObjective =
  "O'zbek tilidagi haqoratli so'zlarni ilmiy jihatdan tartibga solish, ularning semantik, morfologik, pragmatik va tarixiy xususiyatlarini o'rganish, lug'at shaklida tizimlashtirish va jamiyatda ulardan foydalanmaslikni targ'ib qilish.";

export const prefaceHighlights: PrefaceHighlight[] = [
  {
    title: "Ilk ilmiy tajriba",
    description:
      "O'zbek tilida haqoratli so'zlarni izohli lug'at shaklida tartibga solish masalasi ilk bor mustaqil yondashuv sifatida ko'tarilmoqda.",
  },
  {
    title: "Lingvistik ekspertiza uchun muhim",
    description:
      "Sud jarayonlari, huquqiy bahslar va ijtimoiy tarmoqlardagi nizolarni tahlil qilishda bunday lug'at amaliy manba bo'lib xizmat qiladi.",
  },
  {
    title: "Nutq madaniyatiga xizmat qiladi",
    description:
      "Lug'at haqoratli birliklarni targ'ib qilmaydi, aksincha ularning zararini anglash va ulardan voz kechishga undaydi.",
  },
];

export const prefaceSections: PrefaceSection[] = [
  {
    title: "Lingvistik ekspertiza zarurati",
    paragraphs: [
      "Bugungi kunda lingvistik ekspertiza tahlili uchun bunday lug'atning mavjudligi zarur. Sud jarayonlari, huquqiy bahslar, ijtimoiy tarmoqlardagi nizolar va kundalik muloqotlarda haqoratli so'zlardan foydalanish ko'payib ketgani barchamizga ayon. Masalan, ijtimoiy tarmoqlarda oddiy bahslar tezda haqoratli so'zlar bilan tugaydi, bu esa jamiyatda qo'pollik darajasining oshayotganini ko'rsatadi. Ish joylarida yoki ta'lim muassasalarida ham ba'zan odamlar jahl ustida bir-birini kamsituvchi so'zlar bilan xafa qilishadi. Bu holat nutq madaniyatiga zid bo'lib, jamiyatda salbiy muhitni shakllantiradi.",
    ],
  },
  {
    title: "Lug'atning ijtimoiy va tarbiyaviy vazifasi",
    paragraphs: [
      "Shu sababli, haqoratli so'zlarni lug'atlashtirish, ularni o'rganish yoki targ'ib qilish emas, balki ulardan foydalanmaslikka undaydi. Lug'at jamiyatda immunitet vazifasini bajaradi, odamlar bu so'zlarning ma'nosini, darajasini va salbiy ta'sirini anglab, ulardan voz kechishga intiladi. Xuddi televideniyedagi \"Chekish sog'liq uchun zararli\" degan eslatmalar kabi, haqoratli so'zlar lug'atda tartibga solinsa, odamlar ularning zararini anglab, nutq madaniyatiga ko'proq e'tibor qaratadi.",
      "Bu lug'atning yaratilishi o'zbek tilshunosligi uchun yangilik bo'lib, jamiyatda nutq madaniyatini mustahkamlashga xizmat qiladi. Haqoratli so'zlarni tartibga solish orqali biz tilning to'liq manzarasini ko'rsatamiz, jamiyatdagi stereotiplarni anglaymiz va ularning ijtimoiy ta'sirini baholaymiz. Bu jarayon nafaqat ilmiy, balki tarbiyaviy ahamiyatga ham ega.",
    ],
  },
  {
    title: "Mavzuning dolzarbligi",
    paragraphs: [
      "Jamiyatda haqorat qilish ko'payib ketgani, ijtimoiy tarmoqlarda, jamoat joylarida va kundalik muloqotlarda qo'pol so'zlarning tez-tez ishlatilishi bu mavzuni dolzarb qiladi. Statistik kuzatuvlar va so'rovnomalar ham buni tasdiqlaydi, odamlarning katta qismi kundalik hayotda haqoratli so'zlarni ishlatishga moyil. Bu esa jamiyatda madaniy muhitni buzadi, insonlar o'rtasida ishonchni kamaytiradi va nizolarni kuchaytiradi.",
    ],
  },
  {
    title: "Ilmiy yangilik va ijtimoiy ehtiyoj",
    paragraphs: [
      "Bu lug'at o'zbek tilida ilk bor haqoratli so'zlarni izohli shaklda tartibga soladi. Asosiy maqsad — jamiyatda nutq madaniyatini mustahkamlash, haqoratli so'zlardan foydalanish darajasini kamaytirish va odamlarni bunday so'zlardan tiyilishga undashdir. Tilshunoslikda bunday yondashuv nafaqat ilmiy yangilik, balki ijtimoiy ehtiyoj hamdir.",
    ],
  },
  {
    title: "Xulosa",
    paragraphs: [
      "Shunday qilib, ushbu lug'at o'zbek tilida haqoratli so'zlarni jamlash orqali jamiyatda nutq madaniyatini oshirish, insonlar o'rtasida hurmat va ishonchni mustahkamlashga xizmat qiladi. Bu lug'at jamiyatda immunitet vazifasini bajaradi, odamlar haqoratli so'zlarning zararini anglab, ulardan voz kechishga intiladi. Haqoratli so'zlarni o'rganish emas, balki ulardan foydalanmaslikni targ'ib qilish — bu ishning eng katta maqsadi va vazifasidir.",
    ],
  },
];

export const prefaceAuthor = "Gulshana Sobirova";
