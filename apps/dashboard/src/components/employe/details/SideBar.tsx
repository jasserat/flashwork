"use client";
import Mail from "@/assets/icons/Mail";
import Phone from "@/assets/icons/Phone";
import DeleteWarningModal from "@/components/ui/DeleteWarningModal";
import { useAuthStore } from "@/zustand/auth";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type TProps = {
    image: string | StaticImageData;
    buisness_id: string;
    name: string;
    job_name: string;
    email: string;
    phone: string;
    buisness_name: string;
    responsable: any[];
    id: string;
    state: string;
    onSubmit: any;
    deleteemp: any;
    hireDate: any;
};

export const SideBar = ({
    image,
    name,
    buisness_name,
    email,
    job_name,
    phone,
    responsable,
    id,
    state,
    onSubmit,
    deleteemp,
    buisness_id,
    hireDate,
}: TProps) => {
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const { session } = useAuthStore();
    const openDeleteModal = () => {
        setDeleteModalOpen(true);
    };
    const handleDelete = () => {
        console.log("delete clicked");
        deleteemp();
    };
    const pathname = usePathname();
    const [matchPath, setMatchPath] = useState<string | null>(null);

    useEffect(() => {
        if (pathname?.startsWith("/employe")) {
            setMatchPath(pathname);
        } else {
            setMatchPath(null);
        }
    }, [pathname]);
    const calculateAnciennete = (hireDateStr: string) => {
        const hireDate = new Date(hireDateStr);
        const now = new Date();
        const diffInMonths =
            (now.getFullYear() - hireDate.getFullYear()) * 12 +
            (now.getMonth() - hireDate.getMonth());

        if (diffInMonths < 12) {
            return `${diffInMonths} mois`;
        }

        const years = Math.floor(diffInMonths / 12);
        const remainingMonths = diffInMonths % 12;
        return remainingMonths
            ? `${years} an${years > 1 ? "s" : ""} et ${remainingMonths} mois`
            : `${years} an${years > 1 ? "s" : ""}`;
    };

    return (
        <>
            <DeleteWarningModal
                name={`l'employé`}
                handelDelete={handleDelete}
                isOpen={isDeleteModalOpen}
                setIsOpen={setDeleteModalOpen}
            />

            <div className="w-full lg:w-1/4 flex flex-col items-center gap-6 p-6 bg-white rounded-2xl">
                <Image
                    alt=""
                    width={100}
                    height={100}
                    src={image}
                    className="rounded-full w-24 h-24 object-cover "
                />
                <div className="flex flex-col items-center justify-center gap-2">
                    <h4 className="font-bold font-Nunito text-lg lg:text-xl">{name}</h4>
                    <span className="font-normal font-Nunito text-xs lg:text-sm">{job_name}</span>
                </div>
                <div className="bg-grey-scale-100 h-[1px] w-full" />
                <div className="w-full flex flex-col items-start gap-4">
                    <div className="flex items-center justify-center gap-3">
                        <Mail />
                        <span className="text-xs lg:text-sm font-semibold ">{email}</span>
                    </div>
                    <div className="flex items-center justify-center gap-3">
                        <Phone />
                        <span className="text-xs lg:text-sm font-semibold ">{phone}</span>
                    </div>
                    <div className="flex flex-col items-center">
                        {hireDate && (
                            <div className="mt-2 text-sm text-gray-600">
                                Ancienneté : {calculateAnciennete(hireDate)}
                            </div>
                        )}
                    </div>
                </div>
                <div className="bg-grey-scale-100 h-[1px] w-full" />
                <div className="w-full flex flex-col items-start gap-4">
                    <div className="w-full flex flex-col gap-2 items-start group relative">
                        <span className=" font-normal font-Nunito text-xs text-grey-scale-600">
                            Entreprise
                        </span>

                        <div className="flex items-center justify-center gap-3">
                            <Link
                                href={"/entreprises/entreprise_details/" + buisness_id}
                                className="cursor-pointer flex items-center justify-center"
                            >
                                <h3 className="font-semibold font-Nunito text-grey-scale-900 text-sm">
                                    {buisness_name}
                                </h3>
                            </Link>
                        </div>
                    </div>
                    {matchPath && (
                        <div className="w-full flex flex-col gap-2 items-start group relative">
                            <span className=" font-normal font-Nunito text-xs text-grey-scale-600">
                                Responsable
                            </span>
                            {responsable?.map((el) => {
                                return (
                                    <div key={el?.responsable.id}>
                                        {session?.role === "SUPER_ADMIN" ? (
                                            <Link
                                                key={el?.responsable.id}
                                                href={
                                                    "/responsable/responsable_details/" +
                                                    el?.responsable.id
                                                }
                                                className="cursor-pointer flex items-center justify-center"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <Image
                                                        alt=""
                                                        src={el?.responsable?.picture || image}
                                                        width={100}
                                                        height={100}
                                                        className="rounded-full w-8 h-8 object-cover"
                                                    />
                                                    <h3 className="font-semibold font-Nunito text-grey-scale-900 text-sm">
                                                        {el?.responsable?.name}
                                                    </h3>
                                                </div>
                                            </Link>
                                        ) : (
                                            <div className="flex items-center gap-3">
                                                <Image
                                                    alt=""
                                                    src={el?.responsable?.picture || image}
                                                    width={100}
                                                    height={100}
                                                    className="rounded-full w-8 h-8 object-cover"
                                                />
                                                <h3 className="font-semibold font-Nunito text-grey-scale-900 text-sm">
                                                    {el?.responsable?.name}
                                                </h3>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
                <div className="bg-grey-scale-100 h-[1px] w-full" />
                <div className="w-full flex flex-col gap-4">
                    {state === "details" ? (
                        <Link
                            href={
                                matchPath
                                    ? `/employe/update_employe/${id}`
                                    : `/responsable/update_responsable/${id}`
                            }
                            className="mouse-over bg-black text-white rounded-xl w-full flex items-center justify-center py-4 font-bold font-Nunito text-sm"
                        >
                            Modifier
                        </Link>
                    ) : (
                        <button
                            className="mouse-over bg-success rounded-xl w-full flex items-center justify-center py-4 font-bold font-Nunito text-sm text-white "
                            onClick={onSubmit}
                        >
                            Sauvegarder
                        </button>
                    )}
                    <button
                        className="mouse-over bg-error rounded-xl w-full flex items-center justify-center py-4 font-bold font-Nunito text-sm text-white "
                        onClick={openDeleteModal}
                    >
                        Supprimer
                    </button>
                </div>
            </div>
        </>
    );
};
