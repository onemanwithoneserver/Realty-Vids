import { useViewport } from "../../lib/viewport";
import type { LoginPageProps } from "./data";
import LoginDesktop from "./desktop";
import LoginMobile from "./mobile";

export default function LoginPage(props: LoginPageProps) {
  const { isMobile } = useViewport();
  return isMobile ? <LoginMobile {...props} /> : <LoginDesktop {...props} />;
}
