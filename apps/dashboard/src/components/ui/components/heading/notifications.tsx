import cn from "classnames";
import { INotificationsHeading } from "./interfaces";
import { DropDownButton } from "../dropdown/button";
import { NotificationIcon } from "@/assets/icons/components/notification";

export const NotificationsHeading = ({
  has_notification = false,
  notification_items = () => null,
}: INotificationsHeading) => {
  return (
    <DropDownButton
      className={cn("dropdown-end")}
      buttonClassnames={cn(
        "flex items-center justify-center",
        "!p-[10px] !rounded-full",
        "relative",
        "hover:shadow-md transition-all duration-300"
      )}
      buttonActiveClassnames={cn("shadow-md")}
      buttonContent={
        <>
          {has_notification ? <NotificationBubble /> : null}
          <NotificationIcon
            className={cn(
              "size-6 stroke-grey-scale-900",
              "stroke-[1.5] fill-none"
            )}
          />
        </>
      }
      items={notification_items}
    />
  );
};

const NotificationBubble = () => {
  return (
    <span
      className={cn(
        "size-3 rounded-full absolute",
        "top-0 right-0",
        "bg-warning"
      )}
    />
  );
};
