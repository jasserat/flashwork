"use client";

import { useAuthStore } from "@/zustand/auth";
import frLocale from "@fullcalendar/core/locales/fr"; // 👈 Import French
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import { axiosGetAllShiftsByUser, axiosGetResponsableByAccountId } from "@repo/api";
import { useMutation } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import AddsevenshiftModalUserId from "../AddsevenshiftModalUserId";

export default function ResponsibleCalenderComponent() {
    const params = useParams();
    const id = params?.id as string;
    const [allResponsables, setAllResponsables] = useState<any>();
    const calendarRef = useRef<FullCalendar>(null);
    const [initialView, setInitialView] = useState("dayGridMonth");
    const [isModalOpen, setModalOpen] = useState(true);
    const [enterprise, setEnterprise] = useState<any>(null);
    const [profile, setProfile] = useState<any>(null);
    const [scheduleData, setScheduleData] = useState<any[]>([]);
    const [userScheduleData, setUserScheduleData] = useState<any[]>([]);
    const { session } = useAuthStore();

    const { mutate: fetchResponsables, isPending } = useMutation({
        mutationFn: axiosGetResponsableByAccountId,
        onSuccess: (data: any) => {
            setAllResponsables(data.data.result || []);
            setEnterprise(data.data.result?.enterprise || null);
            setProfile(data.data.result || null);
        },
        onError: (error: any) => {
            toast.error(error?.message || "Erreur lors du chargement des responsables");
        },
    });
    useEffect(() => {
        fetchResponsables(id);
    }, [id]);

    // const { mutate: fetchEnterprise, isPending: isFetchingEnterprise } = useMutation({
    //     mutationFn: AxiosgetProfileInfo,
    //     onSuccess: (res: any) => {
    //         const result = res?.data?.result;
    //         setEnterprise(result?.enterprise || null);
    //         setProfile(result || null);
    //     },
    //     onError: (err: any) => {
    //         toast.error(err?.message || "Erreur lors du chargement des responsables");
    //     },
    // });

    const { mutate: fetchShifts } = useMutation({
        mutationFn: axiosGetAllShiftsByUser,
        onSuccess: (data: any) => {
            setScheduleData(data.data.data || []);
        },
        onError: (err: any) => {
            toast.error(err?.message || "Erreur lors du chargement des shifts");
        },
    });

    // Responsive view
    useEffect(() => {
        const handleResize = () => {
            setInitialView(window.innerWidth < 640 ? "timeGridDay" : "dayGridMonth");
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Fetch profile info
    // useEffect(() => {
    //     fetchEnterprise();
    // }, [isModalOpen]);

    // Check if user should see modal
    useEffect(() => {
        const hasAccess =
            enterprise?.sevenshift && enterprise?.companyId && profile?.sevenshiftUserId;
        setModalOpen(!hasAccess);
    }, [enterprise, profile]);

    // Fetch shifts
    useEffect(() => {
        if (enterprise?.sevenshift && enterprise?.companyId) {
            const today = new Date();
            const sixMonthsLater = new Date(today);
            sixMonthsLater.setMonth(today.getMonth() + 6);

            fetchShifts({
                companyId: enterprise.companyId,
                token: enterprise.sevenshift,
                start: today.toISOString().split("T")[0],
                end: sixMonthsLater.toISOString().split("T")[0],
            });
        }
    }, [enterprise]);

    // Filter shifts by user
    useEffect(() => {
        if (!scheduleData.length) return;
        if (session?.role === "USER" && profile?.sevenshiftUserId) {
            setUserScheduleData(
                scheduleData.filter((shift) => shift.user_id === parseInt(profile.sevenshiftUserId))
            );
        } else {
            setUserScheduleData(scheduleData);
        }
    }, [scheduleData, session, profile]);
    useEffect(() => {
        console.log(userScheduleData);
    }, [userScheduleData]);
    const events = useMemo(() => {
        return userScheduleData.map((item) => ({
            id: item.id.toString(),
            title: `${item?.user_name}`,

            start: item.start,
            end: item.end,
            className: "custom-event",
        }));
    }, [userScheduleData]);

    if (isPending) {
        return (
            <div className="w-full h-full flex items-center justify-center">
                <p>Chargement...</p>
            </div>
        );
    }

    return (
        <>
            <AddsevenshiftModalUserId
                setIsOpen={setModalOpen}
                isOpen={isModalOpen}
                enterpriseId={enterprise?.id || ""}
                sevenshiftUserIdUsed={enterprise?.sevenshiftUserId || ""}
            />

            <div className="w-full overflow-x-auto">
                <div className="min-w-[600px] p-4 sm:p-6 md:p-8 bg-gray-100 rounded-lg shadow-md">
                    <div className="calendar-container">
                        <FullCalendar
                            ref={calendarRef}
                            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                            locale={frLocale}
                            initialView="dayGridMonth"
                            headerToolbar={{
                                left: "prev,next today",
                                center: "title",
                                right: "dayGridMonth,timeGridWeek,timeGridDay",
                            }}
                            buttonText={{
                                today: "Aujourd'hui",
                                month: "Mois",
                                week: "Semaine",
                                day: "Jour",
                            }}
                            height="auto"
                            events={events}
                            dayMaxEventRows={15}
                            fixedWeekCount={false}
                            eventDisplay="block"
                            eventTextColor="#000"
                        />
                    </div>
                </div>
            </div>
        </>
    );
}
