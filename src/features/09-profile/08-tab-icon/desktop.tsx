import { m, useReducedMotion } from "framer-motion";
import { Icon } from "../../../components/common";
import { Profile3DIconBody, type ProfileTabIconProps } from "./data";

export function DesktopProfileTabIcon({
  id,
  outlineIcon,
  active,
  size = 17,
}: ProfileTabIconProps) {
  const reduceMotion = useReducedMotion();

  if (!active) {
    return <Icon name={outlineIcon} size={size} />;
  }

  return (
    <m.svg
      key={`${id}-3d-desktop`}
      width={size + 3}
      height={size + 3}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="shrink-0 drop-shadow-[0_2px_5px_rgba(15,23,42,0.42)]"
      initial={reduceMotion ? false : { scale: 0.85, opacity: 0.8 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      <Profile3DIconBody id={id} />
    </m.svg>
  );
}
