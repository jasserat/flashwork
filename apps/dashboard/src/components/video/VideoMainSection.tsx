import { useAuthStore } from "@/zustand/auth";
import {
    axiosGetAllTutorials,
    axiosGetAllUserTutorialProgress,
    axiosGetEnterpriseUserTutorialProgress,
    AxiosgetProfileInfo,
    axiosGetTutorialById,
    axiosGetUserTutorialProgress,
} from "@repo/api";
import { TAccount, TTutorialWithFiles, TUserTutorialProgress } from "@repo/db";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import image from "../../assets/images/video_card_picture.jpg";
import { PaginationMain } from "../ui/components/pagination/main";
import ProgressionTable from "./ProgressionTable";
import VideoCard from "./VideoCard";

const list = ["", "", "", "", ""];

const VideoMainSection = () => {
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(5);
    const [refresh, setRefresh] = useState(false);
    const [isSelected, setIsSelected] = useState<"Vidéos" | "Progression">("Vidéos");
    const [tutos, settutos] = useState<TTutorialWithFiles[]>([]);
    const [prog, setProg] = useState<TUserTutorialProgress[]>([]);
    const [profile, setprofile] = useState<TAccount>();

    const { session } = useAuthStore();
    const { mutate: fetchTutoAdmin, isPending } = useMutation({
        mutationFn: axiosGetTutorialById,
        onSuccess: (data: any) => {
            settutos(data.data.result || []);
        },
        onError: (error: any) => {
            console.log(error?.message || "Erreur lors du chargement des tutoriel");
        },
    });
    const { mutate: getprogSuperAdmin } = useMutation({
        mutationFn: axiosGetAllUserTutorialProgress,
        onSuccess: (data: any) => {
            setProg(data.data.result || []);
        },
        onError: (error: any) => {
            console.log(error?.message || "Erreur lors du chargement des tutoriel");
        },
    });
    const { mutate: getprogAdmin } = useMutation({
        mutationFn: axiosGetEnterpriseUserTutorialProgress,
        onSuccess: (data: any) => {
            setProg(data.data.result || []);
        },
        onError: (error: any) => {
            console.log(error?.message || "Erreur lors du chargement des tutoriel");
        },
    });
    const { mutate: getprogUser } = useMutation({
        mutationFn: axiosGetUserTutorialProgress,
        onSuccess: (data: any) => {
            setProg(data.data.result || []);
        },
        onError: (error: any) => {
            console.log(error?.message || "Erreur lors du chargement des tutoriel");
        },
    });
    const { mutate: fetchTutoSuperADmin } = useMutation({
        mutationFn: axiosGetAllTutorials,
        onSuccess: (data: any) => {
            settutos(data.data.result || []);
        },
        onError: (error: any) => {
            console.log(error?.message || "Erreur lors du chargement des tutoriel");
        },
    });

    const { mutate: getprofile } = useMutation({
        mutationKey: ["getprofiles"],
        mutationFn: AxiosgetProfileInfo,
        onSettled: (data, error) => {
            if (error) {
                console.log(error.message);
            } else if (data?.data.result) {
                setprofile(data.data.result);
            }
        },
    });

    useEffect(() => {
        getprofile();
    }, []);

    useEffect(() => {
        if (profile?.enterpriseId && session?.role === "RESPONSABLE") {
            fetchTutoAdmin(profile?.enterpriseId);
            getprogAdmin(profile?.enterpriseId);
        } else if (profile?.enterpriseId && session?.role === "USER") {
            fetchTutoAdmin(profile?.enterpriseId);
            getprogUser(profile?.id);
        } else {
            fetchTutoSuperADmin();
            getprogSuperAdmin();
        }
    }, [isSelected, refresh]);

    return (
        <div className="w-full bg-white flex flex-col items-center rounded-2xl py-8 px-6 gap-8">
            <div className="w-full justify-start flex items-center gap-4  ">
                <span
                    className={`cursor-pointer py-3 transition-all duration-300 ease-in-out ${
                        isSelected === "Vidéos"
                            ? "font-bold text-sm font-Nunito border-b-2 border-primary-500 text-primary-500"
                            : "font-semibold text-sm font-Nunito text-grey-scale-600"
                    } `}
                    onClick={() => setIsSelected("Vidéos")}
                >
                    Vidéos
                </span>
                {session?.role != "USER" && (
                    <span
                        className={`cursor-pointer py-3 transition-all duration-300 ease-in-out ${
                            isSelected === "Progression"
                                ? "font-bold text-sm font-Nunito border-b-2 border-primary-500 text-primary-500"
                                : "font-semibold text-sm font-Nunito text-grey-scale-600"
                        } `}
                        onClick={() => setIsSelected("Progression")}
                    >
                        Progression
                    </span>
                )}
            </div>
            {isSelected === "Vidéos" && (
                <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {tutos.map((_, i) => (
                        <VideoCard
                            key={i}
                            date={new Date(tutos[i]?.createdAt).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "2-digit",
                                day: "2-digit",
                            })}
                            src={image}
                            title={tutos[i]?.title}
                            desc={tutos[i]?.desc}
                            id={tutos[i]?.id}
                            videoLink={tutos[i]?.files[0]?.link}
                            setRefresh={setRefresh}
                            refresh={refresh}
                        />
                    ))}
                </div>
            )}
            {isSelected === "Progression" && session?.role != "USER" && (
                <div className="w-full flex flex-col items-center rounded-2xl overflow-hidden ">
                    <div className="w-full flex items-center">
                        <ProgressionTable
                            data={prog.slice((page - 1) * perPage, page * perPage).map((item) => ({
                                id: item?.id,
                                tutorialId: item?.tutorial?.id,
                                tutorialTitle: item?.tutorial?.title,
                                progress: item?.progress,
                                completed: item?.completed,
                                updatedAt: new Date(item?.updatedAt).toLocaleDateString("us-US"),
                                user: {
                                    id: item?.user?.id,
                                    name: item?.user?.name,
                                },
                            }))}
                        />
                    </div>
                </div>
            )}

            {isSelected === "Progression" && session?.role != "USER" && (
                <PaginationMain
                    paginationSection={{
                        displayedButtons: 6,
                        page: page,
                        pages: Math.ceil(prog.length / perPage), // Dynamically calculate total pages based on total data
                        setPage: setPage,
                    }}
                    paginationDetails={{
                        from: (page - 1) * perPage + 1,
                        to: Math.min(page * perPage, prog.length),
                        itemsPerPageList: [5, 10, 15, 20],
                        itemsPerPageSelected: perPage,
                        totalItems: prog.length,
                        onChangeItemsPerPage: setPerPage,
                    }}
                />
            )}
        </div>
    );
};

export default VideoMainSection;
