import {
  HiAcademicCap,
  HiBookOpen,
  HiCode,
  HiLightBulb,
  HiLightningBolt,
  HiLockClosed,
  HiOfficeBuilding,
  HiSparkles,
} from "react-icons/hi"

// Names the admin dashboard offers (web/admin.js in the feed API). Add both sides together.
const icons = {
  lock: HiLockClosed,
  building: HiOfficeBuilding,
  lightning: HiLightningBolt,
  bulb: HiLightBulb,
  academic: HiAcademicCap,
  code: HiCode,
  book: HiBookOpen,
  sparkles: HiSparkles,
}

// API items carry an icon name; the built-in fallback data carries the component itself.
export const resolveIcon = (icon, fallback = HiLightBulb) => (typeof icon === "string" ? icons[icon] : icon) ?? fallback
