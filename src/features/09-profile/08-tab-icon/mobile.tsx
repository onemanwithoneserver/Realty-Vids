import { m, useReducedMotion } from "framer-motion";
import { Icon } from "../../../components/common";
import { Profile3DIconBody, type ProfileTabIconProps } from "./data";

export function MobileProfileTabIcon({
  id,
  outlineIcon,
  active,
  size = 15,
}: ProfileTabIconProps) {
  const reduceMotion = useReducedMotion();

  if (!active) {
    return <Icon name={outlineIcon} size={size} />;
  }

  return (
    <m.svg
      key={`${id}-3d-mobile`}
      width={size + 3}
      height={size + 3}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="shrink-0 drop-shadow-[0_2px_4px_rgba(15,23,42,0.36)]"
      initial={reduceMotion ? false : { scale: 0.88, opacity: 0.85 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <Profile3DIconBody id={id} />
    </m.svg>
  );
}
