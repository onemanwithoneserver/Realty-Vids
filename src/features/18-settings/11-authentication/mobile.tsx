import { SettingsAuthenticationView, type SettingsAuthenticationProps } from "./data";

export function MobileSettingsAuthentication(props: SettingsAuthenticationProps) {
  return <SettingsAuthenticationView {...props} compact />;
}
