// VideoPlayerModal.tsx
"use client";

import { axiosGetTutorialExamForUser } from "@repo/api";
import { useMutation } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import toast from "react-hot-toast";
import VideoPlayer, { VideoPlayerHandle } from "./VideoPlayer";
import ExamModal from "./ExamModal";

type VideoPlayerModalProps = {
    tutorialId: string;
    src: string;
    onClose: () => void;
};

const VideoPlayerModal = ({ tutorialId, src, onClose }: VideoPlayerModalProps) => {
    const playerRef = useRef<VideoPlayerHandle>(null);
    const [examOpen, setExamOpen] = useState(false);
    const [exam, setExam] = useState<any | null>(null);

    const handleEscape = useCallback(
        (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                handleClose();
            }
        },
        [] // only depends on `handleClose`, which is declared below
    );

    useEffect(() => {
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("keydown", handleEscape);
        };
    }, [handleEscape]);

    const handleClose = () => {
        playerRef.current?.saveProgress();
        onClose();
    };

    const { mutate: loadExam, isPending: loadingExam } = useMutation({
        mutationKey: ["loadTutorialExam", tutorialId],
        mutationFn: () => axiosGetTutorialExamForUser(tutorialId),
        onSuccess: (res: any) => {
            const ex = res?.data?.result ?? null;
            if (!ex) return;
            setExam(ex);
            setExamOpen(true);
        },
        onError: (e: any) => {
            // Most common: progress < 100 (server should block)
            const msg = e?.response?.data?.message ?? e?.message ?? "Examen indisponible";
            toast.error(msg);
        },
    });

    return createPortal(
        <>
            <div className="fixed z-[99999] inset-0 bg-[#27A376] bg-opacity-40 blur-2xl" />
            <div className="fixed top-0 right-0 left-0 z-[9999999] flex justify-center items-center w-full h-[calc(100%-1rem)] max-h-full overflow-y-auto overflow-x-hidden">
                <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
                    <div
                        className="relative bg-white rounded-xl p-4 max-w-4xl w-full shadow-lg"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={handleClose}
                            className="absolute top-2 right-2 text-gray-500 hover:text-black text-xl font-bold"
                        >
                            &times;
                        </button>
                        <VideoPlayer ref={playerRef} tutorialId={tutorialId} src={src} />

                        <div className="mt-4 flex justify-end">
                            <button
                                onClick={() => loadExam()}
                                disabled={loadingExam}
                                className={`px-4 py-2 rounded-xl font-semibold text-white ${
                                    loadingExam ? "bg-grey-scale-300" : "bg-primary-500"
                                }`}
                            >
                                {loadingExam ? "Chargement..." : "Passer l'examen"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {examOpen && exam && (
                <ExamModal
                    tutorialId={tutorialId}
                    exam={exam}
                    isOpen={examOpen}
                    onClose={() => setExamOpen(false)}
                />
            )}
        </>,
        document.body
    );
};

export default VideoPlayerModal;
