import AnniversaryPopup from "@/components/ui/AnniversaryPopup";
import SpecimenAlertModal from "@/components/ui/specimenModal";
import WelcomePopup from "@/components/ui/WelcomePopup";
import { useAuthStore } from "@/zustand/auth";
import { AxiosgetProfileInfo, axiosLogout } from "@repo/api";
import { useMutation } from "@tanstack/react-query";
import cn from "classnames";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import image from "../../../../../assets/images/profile_picture.jpg";
import { Heading, IHeading } from "../../heading";
import { ISideBar, SideBar } from "../../sidebar";
import { ModalProviderLayout } from "../modalProvider";

interface ILayoutDashboard {
    children: React.ReactNode;
    sidebar: ISideBar;
    heading: IHeading;
}
export const LayoutDashboard = ({ children, heading, sidebar }: ILayoutDashboard) => {
    const [profile, setprofile] = useState<any>();
    const router = useRouter();
    const [showSpecimenModal, setShowSpecimenModal] = useState(false);
    const [showModal, setshowModal] = useState(false);
    const didFetchProfile = useRef(false); // ✅ flag to ensure post-fetch logic
    const [showCongrats, setShowCongrats] = useState(false);
    const { session, setSession, setToken, setAccount } = useAuthStore();

    const { mutate: logout } = useMutation({
        mutationKey: ["logout"],
        mutationFn: axiosLogout,
        onSettled: (data, error) => {
            if (error) {
                console.error(error.message);
            } else if (data?.data.result) {
                console.log(data.data.message || "Déconnexion réussie");
            }
        },
    });
    const handleLogout = () => {
        logout();
        setToken(null);

        setSession(null);
        setAccount(null);
    };
    const { mutate: getprofile } = useMutation({
        mutationKey: ["getprofiles"],
        mutationFn: AxiosgetProfileInfo,
        onSettled: (data, error) => {
            if (error) {
                handleLogout();
            } else if (data?.data.result) {
                setprofile(data.data.result);
            }
            didFetchProfile.current = true; // ✅ mark as loaded (success or fail)
        },
    });
    useEffect(() => {
        getprofile();
    }, []);

    useEffect(() => {
        if (!didFetchProfile.current || !profile || !session) return;

        const needsSpecimen =
            ["USER", "RESPONSABLE"].includes(session.role) && !profile.accountNumber?.trim();
        const welcome = ["USER"].includes(session.role) && !profile.accountNumber?.trim();
        if (needsSpecimen) {
            setShowSpecimenModal(true);
        }
        const hasAccepted = localStorage.getItem("fw_welcome_policy_agreed");

        if (welcome && !hasAccepted) {
            setshowModal(true);
        }
        if (["USER", "RESPONSABLE"].includes(session.role) && profile?.hireDate) {
            const today = new Date();
            const hireDate = new Date(profile.hireDate);
            const isSameMonthDay =
                hireDate.getDate() === today.getDate() && hireDate.getMonth() === today.getMonth();

            const oneYearPassed =
                today.getFullYear() - hireDate.getFullYear() >= 1 && isSameMonthDay;

            const localKey = `flashwork_congrats_${profile.id}_${today.toDateString()}`;

            if (oneYearPassed && !localStorage.getItem(localKey)) {
                setShowCongrats(true);
                localStorage.setItem(localKey, "shown");
            }
        }
    }, [profile, session]);

    const goToSettings = () => {
        router.push("/parametres"); // or whatever route
    };
    return (
        <div
            className={cn("flex", "w-full h-screen", "overflow-x-hidden", {
                "debug-screens": process.env.NODE_ENV === "development",
            })}
        >
            <AnniversaryPopup
                isOpen={showCongrats}
                onClose={() => setShowCongrats(false)}
                enterpriseName={profile?.enterprise?.name || ""}
            />
            <SpecimenAlertModal
                isOpen={showSpecimenModal}
                setIsOpen={setShowSpecimenModal}
                onGoToSettings={goToSettings}
            />
            <WelcomePopup
                entrepriseName={profile?.enterprise?.name}
                isOpen={showModal}
                setIsOpen={setshowModal}
            />
            <ModalProviderLayout>
                <SideBar {...sidebar} />
                <div className={cn("w-full flex-1", "flex flex-col")}>
                    <Heading {...heading} picture={profile?.picture || image} />
                    <div className={cn("flex-1")}>{children}</div>
                </div>
            </ModalProviderLayout>
        </div>
    );
};
