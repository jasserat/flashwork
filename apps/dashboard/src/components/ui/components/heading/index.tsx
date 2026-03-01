import cn from "classnames";
import { IHeading } from "./interfaces";
import { NotificationsHeading } from "./notifications";
import { ProfileDetailsHeading } from "./profile";
export * from "./interfaces";

/**
 * Renders a heading component with a search input, notifications, and profile details.
 * 
 * @param {IHeading} props - The properties for the heading component.
 * @param {boolean} [props.display_notification=true] - Determines whether notifications are displayed.
 * @param {IDropDownButton['items']} props.notification_items - The items to display in the notifications dropdown.
 * @param {(e: React.ChangeEvent<HTMLInputElement>) => void)} props.search_callback - The callback function for the search input.
 * @param {number} props.timeout_search_value - The time in milliseconds to wait before calling the search callback default 2000 ms.
 * @param {boolean} [props.has_notification] - Indicates if there are any notifications to show.
 * @param {string} props.email - The email address to display in the profile details.
 * @param {string} props.name - The name to display in the profile details.
 * @param {IDropDownButton['items']} props.profile_items - The items to display in the profile dropdown.
 * @param {string} [props.picture] - The URL of the profile picture to display.
 * 
 * @returns {JSX.Element} The rendered heading component.
 * 
 * @example
 *       <Heading
            name="Superadmin"
            email="Stevyjun@gmail.com"
            has_notification
            notification_items={(close) => {
              return (
                <>
                  <li
                    className={cn(
                      'py-2 px-3',
                      'hover:bg-grey-scale-100',
                      'rounded-md'
                    )}
                    role="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      close();
                    }}
                  >
                    items notification 1
                  </li>
                </>
              );
            }}
            profile_items={(close) => {
              return (
                <>
                  <li
                    className={cn(
                      'py-2 px-3',
                      'hover:bg-grey-scale-100',
                      'rounded-md'
                    )}
                    role="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      close();
                    }}
                  >
                    items profile 1
                  </li>
                </>
              );
            }}
            search_callback={(e) => console.log(e)}
          />
 */

export const Heading = ({
    display_notification = true,
    notification_items,
    has_notification,
    search_callback,
    timeout_search_value,
    ...profile_props
}: IHeading) => {
    return (
        <div
            className={cn(
                "w-full py-[30px] px-8",
                "flex items-center justify-end",
                "border-b border-grey-scale-100"
            )}
        >
            {/* <SearchInputHeading
        callback={(e) => search_callback(e)}
        timeout_value={timeout_search_value}
      /> */}

            <div className={cn("flex items-stretch gap-8")}>
                {display_notification ? (
                    <>
                        <NotificationsHeading
                            has_notification={has_notification}
                            notification_items={notification_items}
                        />

                        <span className={cn("min-h-full w-[1px] bg-grey-scale-200", "block")} />
                    </>
                ) : null}

                <ProfileDetailsHeading {...profile_props} />
            </div>
        </div>
    );
};
