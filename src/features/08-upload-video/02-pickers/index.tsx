import { useIsMobile } from "../../../lib/viewport";
import {
  CalendarGlyph,
  DropzoneFilmIcon,
  InfoTip,
  RefreshGlyph,
  UploadImageGlyph,
  type ModernDatePickerProps,
  type ModernTimePickerProps,
} from "./data";
import { DesktopModernDatePicker, DesktopModernTimePicker } from "./desktop";
import { MobileModernDatePicker, MobileModernTimePicker } from "./mobile";

export {
  CalendarGlyph,
  DropzoneFilmIcon,
  InfoTip,
  RefreshGlyph,
  UploadImageGlyph,
};
export type { ModernDatePickerProps, ModernTimePickerProps };

export function ModernDatePicker(props: ModernDatePickerProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileModernDatePicker {...props} />
  ) : (
    <DesktopModernDatePicker {...props} />
  );
}

export function ModernTimePicker(props: ModernTimePickerProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileModernTimePicker {...props} />
  ) : (
    <DesktopModernTimePicker {...props} />
  );
}
