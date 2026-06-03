import { useEffect, useMemo, useState } from "react";
import { LockKeyhole, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ACCESS_CREDENTIALS, ACCESS_STORAGE_KEY } from "@/auth/access-config";
import { useLanguage } from "@/i18n/useLanguage";

const getInitialAccess = () => {
  if (typeof window === "undefined") {
    return false;
  }

  return window.localStorage.getItem(ACCESS_STORAGE_KEY) === "granted";
};

const SiteAccessGate = () => {
  const { t } = useLanguage();
  const [isAuthorized, setIsAuthorized] = useState(getInitialAccess);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const copy = useMemo(
    () =>
      t.accessGate ?? {
        eyebrow: "Saytga kirish uchun",
        title: "Login va parolni kiriting",
        description:
          "Saytni ochish uchun bir martalik login va parolni kiriting. To'g'ri kirilgach ushbu qurilmada qayta so'ralmaydi.",
        usernameLabel: "Login",
        usernamePlaceholder: "Loginni kiriting",
        passwordLabel: "Parol",
        passwordPlaceholder: "Parolni kiriting",
        submitLabel: "Kirish",
        errorInvalid: "Login yoki parol noto'g'ri. Qayta urinib ko'ring.",
      },
    [t.accessGate],
  );

  useEffect(() => {
    if (isAuthorized) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isAuthorized]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedUsername = username.trim().toLowerCase();
    const normalizedPassword = password.trim();

    if (
      normalizedUsername === ACCESS_CREDENTIALS.username &&
      normalizedPassword === ACCESS_CREDENTIALS.password
    ) {
      window.localStorage.setItem(ACCESS_STORAGE_KEY, "granted");
      setIsAuthorized(true);
      setError("");
      return;
    }

    setError(copy.errorInvalid);
  };

  if (isAuthorized) {
    return null;
  }

  return (
    <div className="auth-backdrop fixed inset-0 z-[120] flex items-center justify-center px-4 py-8">
      <div className="auth-grid-glow absolute inset-0" />
      <div className="absolute inset-0 bg-slate-950/62 backdrop-blur-md" />

      <div className="auth-panel surface-panel relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-primary/20 bg-card/96 p-6 shadow-[0_36px_120px_-40px_rgba(15,23,42,0.8)] sm:p-8">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-10 h-40 w-40 rounded-full bg-secondary/10 blur-3xl" />

        <div className="relative space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                <LockKeyhole className="h-3.5 w-3.5" />
                <span>{copy.eyebrow}</span>
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-black leading-tight text-foreground" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {copy.title}
                </h2>
                <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {copy.description}
                </p>
              </div>
            </div>

            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary sm:flex">
              <ShieldCheck className="h-6 w-6" />
            </div>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground" htmlFor="site-login">
                {copy.usernameLabel}
              </label>
              <Input
                id="site-login"
                autoFocus
                autoComplete="username"
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                  if (error) {
                    setError("");
                  }
                }}
                placeholder={copy.usernamePlaceholder}
                className="field-polish h-14 rounded-2xl border-white/10 bg-slate-900/70 px-4 text-base text-white placeholder:text-slate-400 focus-visible:ring-primary/40"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground" htmlFor="site-password">
                {copy.passwordLabel}
              </label>
              <Input
                id="site-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (error) {
                    setError("");
                  }
                }}
                placeholder={copy.passwordPlaceholder}
                className="field-polish h-14 rounded-2xl border-white/10 bg-slate-900/70 px-4 text-base text-white placeholder:text-slate-400 focus-visible:ring-primary/40"
              />
            </div>

            {error ? <p className="text-sm font-medium text-destructive">{error}</p> : null}

            <Button
              type="submit"
              className="button-polish button-primary-polish h-14 w-full rounded-2xl bg-primary text-base font-bold text-primary-foreground hover:bg-primary/90"
            >
              {copy.submitLabel}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SiteAccessGate;
