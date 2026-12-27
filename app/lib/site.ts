/** Site-wide info. Keep in sync with car-race-game/src/config.ts. */
export const site = {
  name: "Nitro Rush",
  url: "https://car-race-web.vercel.app",
  tagline: "Offline highway racing",
  description:
    "Nitro Rush is a small offline racing game for Android. Weave through real highway traffic, beat AI rivals and drive a new road every day. No internet, no ads, no account.",
  supportEmail: "siddharthgauri.apps@outlook.com",
  developer: "Siddharth Gauri",
  privacyLastUpdated: "27 December 2026",
  copyrightYear: 2026,
  // Add the store link when the app is live. Empty means "Coming soon".
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.nitrorushcargame",
  social: [
    { name: "Google Play", href: "https://play.google.com/store/apps/developer?id=Siddharth+Gauri" },
    { name: "X", href: "https://x.com/infosiddjain" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/infosiddjain/" },
    { name: "Facebook", href: "https://www.facebook.com/infosiddjain" },
    { name: "Instagram", href: "https://www.instagram.com/infosiddjain/" },
    { name: "GitHub", href: "https://github.com/infosiddjain" },
    { name: "Portfolio", href: "https://sidd-jain-portfolio.vercel.app/" },
  ],
};

export const contactTopics = ["General question", "Bug report", "Feedback or idea", "Privacy"];

export const navLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#daily", label: "Daily Run" },
  { href: "/#cars", label: "Cars" },
  { href: "/#how-to-play", label: "How to play" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export type Car = {
  name: string;
  tagline: string;
  body: string;
  color: string;
  stats: { speed: number; accel: number; handling: number; nitro: number };
};

// Same roster and stat formula as car-race-game/src/game/cars.ts.
const raw = [
  { name: "Vortex GT", tagline: "Balanced street weapon", body: "GT", topSpeed: 42, accel: 10, handling: 11, nitroTank: 1, color: "#e63946" },
  { name: "Iron Brute", tagline: "Raw V8 torque, heavy steering", body: "Muscle", topSpeed: 44, accel: 12, handling: 8.5, nitroTank: 1.15, color: "#ff6b2c" },
  { name: "Phantom X", tagline: "Highest top speed on the grid", body: "Hypercar", topSpeed: 47, accel: 8.5, handling: 9.5, nitroTank: 0.9, color: "#38bdf8" },
  { name: "Dust Runner", tagline: "Agile and quick off the line", body: "Rally", topSpeed: 40, accel: 11.5, handling: 13.5, nitroTank: 1.1, color: "#22c55e" },
  { name: "Apex F", tagline: "Open-wheel monster, tiny nitro", body: "Open-wheel", topSpeed: 45.5, accel: 10.5, handling: 12.5, nitroTank: 0.75, color: "#f5b83d" },
];

const clamp = (v: number) => Math.max(0.05, Math.min(1, v));

export const cars: Car[] = raw.map((c) => ({
  name: c.name,
  tagline: c.tagline,
  body: c.body,
  color: c.color,
  stats: {
    speed: clamp((c.topSpeed - 36) / 12),
    accel: clamp((c.accel - 7) / 6),
    handling: clamp((c.handling - 7) / 7),
    nitro: clamp((c.nitroTank - 0.6) / 0.6),
  },
}));
