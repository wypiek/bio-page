import type { Profile } from "./types.ts";

/**
 * Everything on the page lives here. Edit this file to update the bio page;
 * the markup in src/render/page.ts is generated from it at build time.
 */
export const profile = {
  name: "nobody",
  aka: ["useless", "piece of junk"],
  location: "Poland",
  timeZone: "Europe/Warsaw",
  status: { emoji: ":(", text: "im in pain…" },
  avatar: "https://pbs.twimg.com/profile_images/2124792811862011904/pCvOpxEg.jpg",
  github: "wypiek",
  email: "contact@m5rcel.com",
  tagline: ["why do i exist.", "i wish i was dead.", "my life is pain."],
  bio:
    "end my suffering please. " +
    "i can't stand it, " +
    "please.",
  bioHighlights: ["i am", "sorry i failed you all."],

  socials: [
    { label: "GitHub", href: "https://github.com/wypiek", icon: "github" },
    { label: "X / Twitter", href: "https://x.com/m5rceI", icon: "x" },
    { label: "Discord", href: "https://discord.com/users/318746314991206400", icon: "discord" },
    { label: "Steam", href: "https://steamcommunity.com/id/m5rcel", icon: "steam" },
  ],
  
  domains: [
    "m5rcel.com",
    "discord.lifestyle",
    "bugdroid.today",
    "isledelfino.net",
    "canonical.it.com",
    "noli.click",
    "noli.gay",
    "index.sarl",
    "teb.college",
    "cwel.college",
    "1997131.xyz",
  ],

  palettes: [
    { name: "Crust", hue: 55 },
    { name: "Sage", hue: 135 },
    { name: "Blueberry", hue: 230 },
    { name: "Plum", hue: 300 },
    { name: "Raspberry", hue: 15 },
  ],
} as const satisfies Profile;
