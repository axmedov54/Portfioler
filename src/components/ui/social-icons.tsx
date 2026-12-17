import { Mail } from "lucide-react";
import type { SocialId } from "@/lib/social";
import { GithubIcon, LinkedinIcon, TelegramIcon } from "./icons";

const icons = { telegram: TelegramIcon, github: GithubIcon, linkedin: LinkedinIcon, email: Mail };

export function SocialIcon({ id, className = "size-5" }: { id: SocialId; className?: string }) {
  const Icon = icons[id];
  return <Icon className={className} />;
}
