import { useMemo, useState, type FormEvent } from "react";
import { Mail, Phone, Send, Sparkles } from "lucide-react";
import { authorProfile } from "@/data/profile";
import { contactPageCopies } from "@/data/contactPage";
import { useLanguage } from "@/i18n/useLanguage";
import { toast } from "@/components/ui/use-toast";

const Contact = () => {
  const { language } = useLanguage();
  const copy = contactPageCopies[language];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`${copy.subjectPrefix}: ${name || copy.pageLabel}`);
    const body = encodeURIComponent(
      `Ism: ${name}\nEmail: ${email}\n\nXabar:\n${message}`,
    );

    return `${authorProfile.emailUrl}?subject=${subject}&body=${body}`;
  }, [copy.subjectPrefix, email, message, name]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      toast({
        title: copy.toastErrorTitle,
        description: copy.toastErrorDescription,
        variant: "destructive",
      });
      return;
    }

    toast({
      title: copy.toastSuccessTitle,
      description: copy.toastSuccessDescription,
    });

    window.location.href = mailtoHref;
  };

  return (
    <div className="container mx-auto px-4 py-10 md:py-14">
      <section className="section-reveal mx-auto max-w-6xl">
        <div className="mb-8 space-y-3 md:mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/8 px-4 py-2 text-sm font-semibold text-primary">
            <Sparkles className="h-4 w-4" />
            <span>{copy.pageLabel}</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-foreground md:text-5xl">
            {copy.title}
          </h1>
          <p className="max-w-3xl text-base leading-7 text-muted-foreground md:text-lg">
            {copy.description}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.06fr] lg:items-stretch">
          <div className="section-reveal section-delay-1 surface-panel relative overflow-hidden rounded-[2rem] p-6 md:p-8">
            <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.16),transparent_56%),radial-gradient(circle_at_top_right,hsl(var(--accent)/0.18),transparent_42%)]" />

            <div className="relative z-10 flex h-full flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                  {copy.helperTitle}
                </p>
                <p className="max-w-md text-sm leading-7 text-muted-foreground md:text-base">
                  {copy.helperDescription}
                </p>
              </div>

              <div className="mx-auto w-full max-w-md">
                <div className="float-gentle relative mx-auto h-[270px] w-full">
                  <svg
                    viewBox="0 0 420 320"
                    className="h-full w-full drop-shadow-[0_22px_42px_rgba(17,17,17,0.16)]"
                    aria-hidden="true"
                  >
                    <g transform="translate(232 18) rotate(13)">
                      <rect
                        x="0"
                        y="22"
                        width="175"
                        height="122"
                        rx="18"
                        fill="#ffe1a6"
                        stroke="#2f2f35"
                        strokeWidth="10"
                      />
                      <rect
                        x="124"
                        y="40"
                        width="38"
                        height="28"
                        rx="4"
                        fill="#3ba0ff"
                        stroke="#2f2f35"
                        strokeWidth="8"
                      />
                    </g>

                    <g transform="translate(38 122)">
                      <rect
                        x="0"
                        y="0"
                        width="282"
                        height="174"
                        rx="18"
                        fill="#ffab2f"
                        stroke="#2f2f35"
                        strokeWidth="10"
                      />
                      <path
                        d="M10 24 L141 128 L272 24"
                        fill="none"
                        stroke="#2f2f35"
                        strokeWidth="10"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M14 164 L95 78"
                        fill="none"
                        stroke="#2f2f35"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                      <path
                        d="M268 164 L188 78"
                        fill="none"
                        stroke="#2f2f35"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                    </g>
                  </svg>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <a
                  href={authorProfile.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="button-polish card-lift rounded-3xl border border-border/80 bg-background/75 px-4 py-4"
                >
                  <Send className="mb-3 h-5 w-5 text-primary" />
                  <p className="text-sm font-semibold text-foreground">{copy.telegramCta}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{authorProfile.telegram}</p>
                </a>

                <a
                  href={authorProfile.emailUrl}
                  className="button-polish card-lift rounded-3xl border border-border/80 bg-background/75 px-4 py-4"
                >
                  <Mail className="mb-3 h-5 w-5 text-primary" />
                  <p className="text-sm font-semibold text-foreground">{copy.emailCta}</p>
                  <p className="mt-1 truncate text-xs text-muted-foreground">{authorProfile.email}</p>
                </a>

                <a
                  href={authorProfile.phoneUrl}
                  className="button-polish card-lift rounded-3xl border border-border/80 bg-background/75 px-4 py-4"
                >
                  <Phone className="mb-3 h-5 w-5 text-primary" />
                  <p className="text-sm font-semibold text-foreground">{copy.phoneCta}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{authorProfile.phone}</p>
                </a>
              </div>
            </div>
          </div>

          <div className="section-reveal section-delay-2 surface-panel rounded-[2rem] p-6 md:p-8">
            <div className="mb-6 space-y-2">
              <h2 className="text-3xl font-bold text-foreground">{copy.formTitle}</h2>
              <p className="text-sm leading-7 text-muted-foreground md:text-base">
                {copy.formDescription}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-sm font-semibold text-foreground">
                  {copy.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={copy.namePlaceholder}
                  className="field-polish h-14 w-full rounded-2xl px-4 text-base text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-sm font-semibold text-foreground">
                  {copy.emailLabel}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={copy.emailPlaceholder}
                  className="field-polish h-14 w-full rounded-2xl px-4 text-base text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-sm font-semibold text-foreground">
                  {copy.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder={copy.messagePlaceholder}
                  className="field-polish min-h-[180px] w-full rounded-[1.6rem] px-4 py-4 text-base text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <button
                type="submit"
                className="button-polish button-primary-polish flex h-14 w-full items-center justify-center rounded-2xl bg-primary px-5 text-base font-semibold text-primary-foreground"
              >
                {copy.submitLabel}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
