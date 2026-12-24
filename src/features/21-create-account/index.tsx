import { useViewport } from "../../lib/viewport";
import type { CreateAccountPageProps } from "./data";
import CreateAccountDesktop from "./desktop";
import CreateAccountMobile from "./mobile";

export default function CreateAccountPage(props: CreateAccountPageProps) {
  const { isMobile } = useViewport();
  return isMobile ? <CreateAccountMobile {...props} /> : <CreateAccountDesktop {...props} />;
}
