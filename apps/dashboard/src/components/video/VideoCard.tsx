import Delete from "@/assets/icons/Delete";
import { useAuthStore } from "@/zustand/auth";
import { axiosDeleteTutorial } from "@repo/api";
import { useMutation } from "@tanstack/react-query";
import moment from "moment";
import Image, { StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import DeleteWarningModal from "../ui/DeleteWarningModal";
import VideoPlayerModal from "./VideoPlayerModal";

type TProps = {
    title: string;
    date: Date | string;
    src: string | StaticImageData;
    id: string;
    videoLink: string;
    desc?: string;
    refresh: any;
    setRefresh: any;
};

const VideoCard = ({ date, src, title, id, videoLink, desc, refresh, setRefresh }: TProps) => {
    const [open, setOpen] = useState(false);
    const { session } = useAuthStore();
    const [thumbnail, setThumbnail] = useState<string | null>(null);
    const [deleteModal, setDeleteModal] = useState(false);

    const handleClick = () => {
        setOpen(true);
    };
    const { mutate: deleteemp } = useMutation({
        mutationFn: axiosDeleteTutorial,
        onSuccess: (data: any) => {
            toast.success(data.data.msg);
            setRefresh(!refresh);
        },
        onError: (error: any) => {
            toast.error(error?.message);
        },
    });

    useEffect(() => {
        const video = document.createElement("video");
        video.crossOrigin = "anonymous";
        video.src = videoLink;

        video.addEventListener("loadedmetadata", () => {
            const duration = video.duration;
            const randomTime = Math.min(
                Math.max(1, Math.random() * (duration - 1)),
                duration - 0.5
            );

            video.currentTime = randomTime;
        });

        video.addEventListener("seeked", () => {
            const canvas = document.createElement("canvas");
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext("2d");
            if (ctx) {
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL("image/jpeg");
                setThumbnail(dataUrl);
            }
        });

        video.load();
    }, [videoLink]);
    const handleDelete = () => {
        deleteemp(id);
    };

    return (
        <>
            <div className="rounded-2xl relative w-full border overflow-hidden hover:shadow-md cursor-pointer">
                <DeleteWarningModal
                    name={`ce vidéos de formation`}
                    handelDelete={handleDelete}
                    isOpen={deleteModal}
                    setIsOpen={setDeleteModal}
                />
                {session?.role !== "USER" && (
                    <div
                        className="absolute top-2 right-2 bg-red p-2 rounded-xl cursor-pointer"
                        onClick={() => {
                            setDeleteModal(true);
                        }}
                    >
                        <Delete />
                    </div>
                )}
                <Image
                    onClick={handleClick}
                    alt={title}
                    src={thumbnail || src}
                    className="h-24 object-cover w-full"
                    width={400}
                    height={96}
                />
                <div className="p-5 flex flex-col items-start gap-2" onClick={handleClick}>
                    <span className="font-medium font-Nunito text-sm text-grey-scale-500">
                        {moment(date).isValid()
                            ? moment(date).format("MM/DD/YYYY")
                            : "Invalid date"}
                    </span>
                    <h2 className="font-bold font-Nunito text-base text-primary-500">{title}</h2>
                    {desc && (
                        <h3 className="font-bold font-Nunito text-base text-gray-900">{desc}</h3>
                    )}
                </div>
            </div>

            {open && (
                <VideoPlayerModal tutorialId={id} onClose={() => setOpen(false)} src={videoLink} />
            )}
        </>
    );
};

export default VideoCard;
