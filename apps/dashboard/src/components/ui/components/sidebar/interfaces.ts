import { JSX } from "react";

export interface ISideBar {
  logo: React.ReactNode;
  links: {
    Icon: ({ ...props }: React.SVGAttributes<SVGSVGElement>) => JSX.Element;
    href: string;
    label: string;
    buttonCustomClassnames?: string;
    buttonOnSelectedClassnames?: string;
    linkCustomClassnames?: string;
    iconCustomClassnames?: string;
    linkOnSelectedClassnames?: string;
    iconOnSelectedClassnames?: string;
    customFn?: () => void;
  }[];
}
