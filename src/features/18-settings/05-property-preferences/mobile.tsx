import { PropertyPreferencesView, type SettingsPropertyPreferencesProps } from "./data";

export function MobileSettingsPropertyPreferences(props: SettingsPropertyPreferencesProps) {
  return <PropertyPreferencesView {...props} compact />;
}
