// VideoPlayer.tsx
"use client";

import { useAuthStore } from "@/zustand/auth";
import { axiosUpdateUserTutorialProgress } from "@repo/api";
import { useMutation } from "@tanstack/react-query";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export type VideoPlayerHandle = {
    saveProgress: () => void;
};

type VideoPlayerProps = {
    src: string;
    tutorialId: string;
};

const VideoPlayer = forwardRef<VideoPlayerHandle, VideoPlayerProps>(({ src, tutorialId }, ref) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const { session } = useAuthStore();

    const { mutate: saveProgress } = useMutation({
        mutationKey: ["videoProgress", tutorialId, session?.id],
        mutationFn: axiosUpdateUserTutorialProgress,
    });

    const handleSaveProgress = () => {
        const video = videoRef.current;
        const userId = session?.id;
        if (!video || !userId || !tutorialId) return;

        const percent = Math.round((video.currentTime / video.duration) * 100);
        saveProgress({
            userId,
            tutorialId,
            progress: Math.min(percent, 100),
            completed: percent === 100,
        });
    };

    useImperativeHandle(ref, () => ({
        saveProgress: handleSaveProgress,
    }));

    useEffect(() => {
        const handleBeforeUnload = () => handleSaveProgress();

        window.addEventListener("beforeunload", handleBeforeUnload);
        return () => {
            handleSaveProgress();
            window.removeEventListener("beforeunload", handleBeforeUnload);
        };
    }, []);

    return (
        <div className="w-full flex justify-center items-center mx-auto">
            <video
                ref={videoRef}
                src={src}
                controls
                className="w-full max-w-[380px] rounded-xl"
                onEnded={handleSaveProgress}
            />
        </div>
    );
});

VideoPlayer.displayName = "VideoPlayer";
export default VideoPlayer;
