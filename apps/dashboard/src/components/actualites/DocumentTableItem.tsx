"use client";
import { WorkIcon } from "@/assets/icons/components/work";
import { useAuthStore } from "@/zustand/auth";
import { TNews } from "@repo/db";
import classNames from "classnames";
import moment from "moment";
import Image, { StaticImageData } from "next/image";
import { useRouter } from "next/navigation";
import Delete from "../../assets/icons/Delete";
import Time from "../../assets/icons/Time";
import ActionButton from "../ui/buttons/ActionButton";

type TProps = {
    name: string;
    src: string | StaticImageData;
    title: string;
    type: string;
    enterprise?: string;
    time: string | Date;
    published: boolean;
    deleteFn: () => void;
    detailFN: () => void;
    role?: string;
    id: string;
    newsItem: TNews;
};

const DocumentTableItem = ({
    deleteFn,
    detailFN,
    time,
    title,
    name,
    enterprise,
    src,
    type,
    role,
    published,
    id,
    newsItem,
}: TProps) => {
    const user = useAuthStore((state) => state.session);
    const route = useRouter();

    const isSuperAdmin = role === "SUPER_ADMIN";

    return (
        <div
            className={classNames(
                "w-full bg-white",
                "flex flex-col gap-4",
                "p-4 md:p-8",
                "rounded-2xl",
                "cursor-pointer",
                "shadow-sm",
                "relative",
                isSuperAdmin && "border-2 border-grey"
            )}
            onClick={() => route.push("/actualites/details/" + id)}
        >
            <h3 className="font-bold text-lg md:text-xl">{title}</h3>

            <div>
                <span className="px-3 py-1 text-primary-500 text-xs font-bold font-Nunito bg-primary-100 rounded-lg">
                    {type}
                </span>
            </div>

            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between w-full">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
                    <div className="flex items-center gap-2">
                        <Image alt="" src={src} className="w-6 h-6 rounded-full object-cover" />
                        <span className="font-Nunito font-normal text-sm text-grey-scale-900">
                            {name}
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Time className="w-[18px] h-[18px]" />
                        <span className="text-sm font-[400] text-grey-scale-600">
                            {moment(time).format("Do MMM YYYY")}
                        </span>
                    </div>
                    {enterprise && (
                        <div className="flex items-center gap-2">
                            <WorkIcon className="w-[18px] h-[18px]" />
                            <span className="text-sm font-[400] text-grey-scale-600">
                                {enterprise}
                            </span>
                        </div>
                    )}
                </div>

                {user?.role === "SUPER_ADMIN" && (
                    <div className="flex items-center justify-end md:justify-start gap-4">
                        <ActionButton
                            //@ts-ignore
                            fn={(e: any) => {
                                e.stopPropagation(); // prevent card click
                                deleteFn();
                            }}
                            icon={<Delete className="group-hover:[&>path]:fill-white" />}
                        />
                    </div>
                )}
                {user?.role === "RESPONSABLE" && newsItem.AccountId === user.id && (
                    <div className="flex items-center justify-end md:justify-start gap-4">
                        <ActionButton
                            //@ts-ignore
                            fn={(e: any) => {
                                e.stopPropagation(); // prevent card click
                                deleteFn();
                            }}
                            icon={<Delete className="group-hover:[&>path]:fill-white" />}
                        />
                    </div>
                )}
            </div>

            {published && (
                <span className="absolute top-4 right-4 md:top-8 md:right-8 px-3 py-1 text-primary-500 text-xs font-bold font-Nunito bg-primary-100 rounded-lg">
                    Publié
                </span>
            )}
        </div>
    );
};

export default DocumentTableItem;
