import { profile } from "./profile";

// Set to false to remove recruiting language from the hero and contact section.
export const openToWork = true;

const social: { github: string; linkedin?: string; email?: string; twitter?: string; aws?: string } = profile.social;
export const email = social.email?.trim() ?? "";
export const networks = [
  { title: "GitHub", url: social.github.trim() },
  { title: "LinkedIn", url: social.linkedin?.trim() ?? "" },
  { title: "X", url: (social.twitter ?? "https://x.com/himanshu2tech").trim() },
  { title: "AWS Builder", url: (social.aws ?? "https://builder.aws.com/community/@himanshu2296").trim() },
].filter(link => /^https:\/\//i.test(link.url));
