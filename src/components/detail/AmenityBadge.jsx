import {
  Wifi, UtensilsCrossed, Car, Snowflake, WashingMachine, Dumbbell,
  Zap, Camera, GlassWater, Tv, Sparkles, Shield,
} from "lucide-react";

const iconMap = {
  wifi: Wifi,
  food: UtensilsCrossed,
  parking: Car,
  ac: Snowflake,
  laundry: WashingMachine,
  gym: Dumbbell,
  power_backup: Zap,
  cctv: Camera,
  water_purifier: GlassWater,
  tv: Tv,
  cleaning: Sparkles,
  security: Shield,
};

const labelMap = {
  wifi: "WiFi",
  food: "Food/Mess",
  parking: "Parking",
  ac: "AC",
  laundry: "Laundry",
  gym: "Gym",
  power_backup: "Power Backup",
  cctv: "CCTV",
  water_purifier: "Water Purifier",
  tv: "TV/Common Room",
  cleaning: "Cleaning Service",
  security: "24/7 Security",
};

export default function AmenityBadge({ amenity, size = "md" }) {
  const Icon = iconMap[amenity] || Shield;
  const label = labelMap[amenity] || amenity;

  const sizes = {
    sm: { icon: "w-4 h-4", padding: "px-3 py-1.5", text: "text-xs" },
    md: { icon: "w-5 h-5", padding: "px-4 py-2.5", text: "text-sm" },
    lg: { icon: "w-6 h-6", padding: "px-5 py-3", text: "text-base" },
  };

  const s = sizes[size];

  return (
    <div
      className={`flex items-center gap-2 ${s.padding} rounded-xl bg-gray-50 dark:bg-dark-700/50 
                  border border-gray-100 dark:border-dark-600 transition-colors`}
    >
      <Icon className={`${s.icon} text-primary-500 dark:text-primary-400`} />
      <span className={`${s.text} font-medium text-gray-700 dark:text-dark-200`}>{label}</span>
    </div>
  );
}
