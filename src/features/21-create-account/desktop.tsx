import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { RV_EASE } from "../../components/common";
import { getThemeBrandAssets } from "../../lib/assets";
import { AuthFooter, AuthPageBackdrop, AuthThemeToggle } from "../20-login/auth-footer";
import type { CreateAccountPageProps } from "./data";
import { SignupStepIllustration } from "./illustrations";
import { RegistrationFlow, type RegistrationState } from "./steps";

export default function CreateAccountDesktop({
  theme,
  onAccountCreated,
  onGoToLogin,
}: CreateAccountPageProps) {
  const reduceMotion = useReducedMotion();
  const brand = getThemeBrandAssets(theme);
  const [state, setState] = useState<RegistrationState>({
    step: 1,
    direction: 1,
    fullName: "",
    email: "",
    phone: "",
    role: "buyer",
    username: "",
    password: "",
    confirmPassword: "",
    emailOtp: "",
    phoneOtp: "",
    emailVerified: false,
    phoneVerified: false,
    completed: false,
  });

  const patch = (next: Partial<RegistrationState>) => {
    setState((prev) => ({ ...prev, ...next }));
  };

  return (
    <section className="relative min-h-[calc(100vh-var(--preview-bar-h))] w-full px-6 md:px-10 py-6 flex flex-col justify-between bg-transparent overflow-hidden">
      <AuthPageBackdrop />

      <div className="relative z-[1] w-full max-w-[1040px] mx-auto flex items-center justify-end pb-2">
        <AuthThemeToggle />
      </div>

      <div className="relative z-[1] my-auto w-full max-w-[1040px] mx-auto py-4 grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
        <div className="hidden lg:block lg:col-span-6">
          <SignupStepIllustration
            step={state.step}
            completed={state.completed}
            usernamePreview={state.username}
            emailVerified={state.emailVerified}
            phoneVerified={state.phoneVerified}
          />
        </div>

        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: RV_EASE }}
          className="lg:col-span-6 w-full max-w-[420px] mx-auto space-y-5"
        >
          <div className="flex justify-center lg:justify-start">
            <span className="rv-brand-logo h-12">
              <img src={brand.logo} alt="Realty Vids" />
            </span>
          </div>

          <div className="lg:hidden w-full">
            <SignupStepIllustration
              step={state.step}
              completed={state.completed}
              usernamePreview={state.username}
              emailVerified={state.emailVerified}
              phoneVerified={state.phoneVerified}
              compact
            />
          </div>

          <RegistrationFlow
            state={state}
            onChange={patch}
            onComplete={onAccountCreated}
            onGoToLogin={onGoToLogin}
          />

          <AuthFooter align="responsive" />
        </m.div>
      </div>
    </section>
  );
}
