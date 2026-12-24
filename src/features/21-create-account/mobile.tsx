import { useState } from "react";
import { getThemeBrandAssets } from "../../lib/assets";
import { AuthFooter, AuthPageBackdrop, AuthThemeToggle } from "../20-login/auth-footer";
import type { CreateAccountPageProps } from "./data";
import { SignupStepIllustration } from "./illustrations";
import { RegistrationFlow, type RegistrationState } from "./steps";

export default function CreateAccountMobile({
  theme,
  onAccountCreated,
  onGoToLogin,
}: CreateAccountPageProps) {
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
    <section className="relative min-h-screen w-full px-5 py-6 flex flex-col justify-between bg-transparent overflow-hidden">
      <AuthPageBackdrop />

      <div className="relative z-[1] space-y-4 max-w-[400px] w-full mx-auto">
        <div className="flex flex-col items-center text-center pt-1">
          <div className="w-full flex items-center justify-between gap-3 mb-1">
            <span className="rv-brand-logo h-11">
              <img src={brand.logo} alt="Realty Vids" />
            </span>
            <AuthThemeToggle />
          </div>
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
          compact
        />
      </div>

      <div className="relative z-[1] pt-5">
        <AuthFooter align="center" />
      </div>
    </section>
  );
}
