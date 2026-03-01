import { StaticImageData } from "next/image";
import { IDropDownButton } from "../dropdown/button";

export interface INotificationsHeading {
  notification_items?: IDropDownButton["items"];
  has_notification?: boolean;
}

export interface IProfileDetailsHeading {
  picture?: string | StaticImageData;
  email: string;
  name: string;
  profile_items: IDropDownButton["items"];
}

export interface IHeading
  extends INotificationsHeading,
    IProfileDetailsHeading {
  display_notification?: boolean;
  search_callback: (e: React.ChangeEvent<HTMLInputElement>) => void;
  timeout_search_value?: number;
}

export interface ISearchInputHeading {
  timeout_value?: number;
  callback: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
