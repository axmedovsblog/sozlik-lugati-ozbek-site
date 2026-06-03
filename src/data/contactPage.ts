import type { Language } from "@/i18n/translations";

export interface ContactPageCopy {
  pageLabel: string;
  title: string;
  description: string;
  formTitle: string;
  formDescription: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  helperTitle: string;
  helperDescription: string;
  telegramCta: string;
  emailCta: string;
  phoneCta: string;
  toastSuccessTitle: string;
  toastSuccessDescription: string;
  toastErrorTitle: string;
  toastErrorDescription: string;
  subjectPrefix: string;
}

export const contactPageLabels: Record<Language, string> = {
  uz: "Aloqa",
  en: "Contact",
  ru: "Контакты",
};

export const contactPageCopies: Record<Language, ContactPageCopy> = {
  uz: {
    pageLabel: "Aloqa",
    title: "Aloqa",
    description: "Biz bilan bog'lanish uchun ushbu formani to'ldiring yoki bevosita aloqa ma'lumotlaridan foydalaning.",
    formTitle: "Xabar yuborish",
    formDescription: "Forma yuborilganda email oynasi ochiladi va xabaringiz muallif manziliga tayyor holatda yo'naltiriladi.",
    nameLabel: "Ism va familiya",
    namePlaceholder: "Ism va familiyangizni kiriting",
    emailLabel: "Email",
    emailPlaceholder: "Email manzilingiz",
    messageLabel: "Xabar",
    messagePlaceholder: "Siz nima haqida yozmoqchisiz?",
    submitLabel: "Yuborish",
    helperTitle: "Bevosita bog'lanish",
    helperDescription: "Telegram, email yoki telefon orqali muallif bilan tezkor aloqaga chiqishingiz mumkin.",
    telegramCta: "Telegram orqali yozish",
    emailCta: "Email ochish",
    phoneCta: "Qo'ng'iroq qilish",
    toastSuccessTitle: "Xabar tayyorlandi",
    toastSuccessDescription: "Endi email ilovangizda xabarni yuborishingiz mumkin.",
    toastErrorTitle: "Maydonlarni to'ldiring",
    toastErrorDescription: "Ism, email va xabar maydonlari bo'sh qolmasligi kerak.",
    subjectPrefix: "Saytdan yangi murojaat",
  },
  en: {
    pageLabel: "Contact",
    title: "Contact",
    description: "Fill out the form below to get in touch, or use the direct contact details on the page.",
    formTitle: "Send a message",
    formDescription: "Submitting the form opens your email client with a prepared message addressed to the author.",
    nameLabel: "Full name",
    namePlaceholder: "Enter your full name",
    emailLabel: "Email",
    emailPlaceholder: "Your email address",
    messageLabel: "Message",
    messagePlaceholder: "What would you like to write about?",
    submitLabel: "Send",
    helperTitle: "Direct contact",
    helperDescription: "You can also reach the author quickly through Telegram, email, or phone.",
    telegramCta: "Message on Telegram",
    emailCta: "Open email",
    phoneCta: "Call now",
    toastSuccessTitle: "Message prepared",
    toastSuccessDescription: "You can now send the message from your email app.",
    toastErrorTitle: "Complete the fields",
    toastErrorDescription: "Name, email, and message are required before sending.",
    subjectPrefix: "New message from the website",
  },
  ru: {
    pageLabel: "Контакты",
    title: "Контакты",
    description: "Заполните форму ниже, чтобы связаться с нами, или воспользуйтесь прямыми контактными данными.",
    formTitle: "Отправить сообщение",
    formDescription: "После отправки откроется почтовое приложение с готовым письмом на адрес автора.",
    nameLabel: "Имя и фамилия",
    namePlaceholder: "Введите имя и фамилию",
    emailLabel: "Email",
    emailPlaceholder: "Ваш адрес электронной почты",
    messageLabel: "Сообщение",
    messagePlaceholder: "О чем вы хотите написать?",
    submitLabel: "Отправить",
    helperTitle: "Прямая связь",
    helperDescription: "С автором можно быстро связаться через Telegram, email или по телефону.",
    telegramCta: "Написать в Telegram",
    emailCta: "Открыть email",
    phoneCta: "Позвонить",
    toastSuccessTitle: "Сообщение подготовлено",
    toastSuccessDescription: "Теперь вы можете отправить письмо из вашего почтового приложения.",
    toastErrorTitle: "Заполните поля",
    toastErrorDescription: "Перед отправкой заполните имя, email и сообщение.",
    subjectPrefix: "Новое сообщение с сайта",
  },
};
