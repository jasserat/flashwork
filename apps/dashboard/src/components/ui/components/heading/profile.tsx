import { ArrowIcon } from "@/assets/icons/components/arrow";
import cn from "classnames";
import Image from "next/image";
import { DropDownButton } from "../dropdown/button";
import { IProfileDetailsHeading } from "./interfaces";

export const ProfileDetailsHeading = ({
    email,
    name,
    profile_items = () => null,
    picture,
}: IProfileDetailsHeading) => {
    return (
        <DropDownButton
            className={cn("dropdown-end")}
            buttonClassnames={cn(
                "flex items-center gap-3",
                "!p-0 !border-0",
                '[&:hover>svg[aria-label="arrow"]]:stroke-primary-300',
                '[&:hover>img[alt="profile_picture"]]:shadow-xl',
                '[&:hover>div[aria-label="profile_details"]>span]:drop-shadow-md',
                '[&:hover>div[aria-label="profile_details"]>span]:transition-all',
                '[&:hover>div[aria-label="profile_details"]>span]:duration-300'
            )}
            buttonActiveClassnames={cn(
                '[&>svg[aria-label="arrow"]]:stroke-primary-300',
                '[&>img[alt="profile_picture"]]:shadow-xl',
                '[&>div[aria-label="profile_details"]>span]:drop-shadow-md'
            )}
            buttonContent={
                <>
                    <Image
                        className={cn(
                            "rounded-full size-[44px] min-w-[44px]",
                            "transition-all duration-300",
                            "object-cover"
                        )}
                        src={
                            picture ||
                            "https://s3-alpha-sig.figma.com/img/6b85/1d7b/7369343fda1fb989dcd837249b0df82a?Expires=1736121600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=NGaIF7NIAKJ~G1Xkea5EndjnW4VJscR2douTL-cV26WpSykmHmPig77q~AV-yLQwGHO~tyYig4vBmeo6oFQaS6rNvR2-jp7CEg5WZ8XoMt16or4rJJD5kWqxL3EplfFNkSjjoiBtjEktKDxoSUylv8X2UWWmcEnztYFNpvyZyHnhRnpJ0Iw50l02dBrZ5sBDw0FJ2E5VOrqjAK7H8EXA9dZyRJDvTu1oHiR~W60ZhyXfCxy-E-oW-2caddaLd~1Gj~Pwrlc4q7iSZY0cXHWjUfEEZ-gbF9eApBbLGSe~vegNuq7ZobCDyS6I4tJQezQDtzDKppYBWyLl71DjPlbWuw__"
                        }
                        height={255}
                        width={255}
                        alt="profile picture"
                    />

                    <div aria-label="profile details" className={cn("flex flex-col gap-1")}>
                        <span className={cn("B-L font-bold")}>{name}</span>
                        <span className={cn("B-S text-grey-scale-500 font-medium hidden lg:block")}>
                            {email}
                        </span>
                    </div>

                    <ArrowIcon
                        aria-label="arrow"
                        className={cn("size-[18px]", "rounded-full", "transition-all duration-300")}
                    />
                </>
            }
            items={profile_items}
        />
    );
};
