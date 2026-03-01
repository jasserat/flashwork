import { ChatIcon } from "@/assets/icons/components/chat";
import { LogoutIcon } from "@/assets/icons/components/exit";
import { SettingsIcon } from "@/assets/icons/components/settings";
import { UserFilledIcon, UsersIcon } from "@/assets/icons/components/user";
import { WorkIcon } from "@/assets/icons/components/work";

export const sidebarLinks = [
  {
    href: "/employee",
    label: "Employés",
    Icon: UserFilledIcon,
  },
  {
    href: "/responsible",
    label: "Responsables",
    Icon: UsersIcon,
  },
  {
    href: "/companies",
    label: "Entreprises",
    Icon: WorkIcon,
  },
  {
    href: "/news",
    label: "Actualités",
    Icon: ChatIcon,
  },
  {
    href: "/settings",
    label: "Paramètres",
    Icon: SettingsIcon,
  },
  {
    href: "#",
    label: "Se déconnecter",
    Icon: LogoutIcon,
  },
];
