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
import AddsevenshiftModalUserIdAdmin from "../AddsevenshiftModalUserIdAdmin";

export default function EmployeeCalenderComponent() {
    const params = useParams();
    const id = params?.id as string;
    const [allResponsables, setAllResponsables] = useState<any>();
    const calendarRef = useRef<FullCalendar>(null);
    const [initialView, setInitialView] = useState("dayGridMonth");
    const [isModalOpen, setModalOpen] = useState(false);
    const [enterprise, setEnterprise] = useState<any>(null);
    const [profile, setProfile] = useState<any>(null);
    const [scheduleData, setScheduleData] = useState<any[]>([]);
    const [userScheduleData, setUserScheduleData] = useState<any[]>([]);
    const { session } = useAuthStore();
    const toUtcDay = (d: Date) => `${d.toISOString().slice(0, 10)}T00:00:00Z`;
    const toUtcDayEnd = (d: Date) => `${d.toISOString().slice(0, 10)}T23:59:59Z`;

    const { mutate: fetchResponsables, isPending } = useMutation({
        mutationFn: axiosGetResponsableByAccountId,
        onSuccess: (data: any) => {
            setAllResponsables(data.data.result || []);
            if (data.data.result.enterprise) {
                setEnterprise(data.data.result?.enterprise);
            } else {
                setEnterprise(data.data.result?.enterprises[0].enterprise || null);
            }

            setProfile(data.data.result);
        },
        onError: (error: any) => {
            toast.error(error?.message || "Erreur lors du chargement des responsables");
        },
    });
    useEffect(() => {
        fetchResponsables(id);
    }, [id]);

    const { mutate: fetchShifts } = useMutation({
        mutationFn: axiosGetAllShiftsByUser, // keep your existing function
        onSuccess: (resp: any) => {
            // accept both { data: { data: [...] } } or { data: [...] }
            const payload = resp?.data ?? resp;
            const list = Array.isArray(payload?.data)
                ? payload.data
                : Array.isArray(payload)
                  ? payload
                  : [];
            setScheduleData(list);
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
    // Check if user should see modal
    useEffect(() => {
        const hasAccess = profile?.sevenshiftUserId && enterprise?.sevenshift;

        setModalOpen(!hasAccess);
    }, [profile, enterprise]);

    // Fetch shifts
    useEffect(() => {
        if (isModalOpen) return;

        if (enterprise?.sevenshift && enterprise?.companyId && profile?.sevenshiftUserId) {
            // 👉 make sure companyId is numeric (7shifts company id), not your UUID
            const companyIdNum = Number(enterprise.companyId);
            if (Number.isNaN(companyIdNum)) {
                console.warn("Non-numeric 7shifts companyId in prod:", enterprise.companyId);
                toast.error("ID d’entreprise 7shifts invalide (non numérique)");
                return;
            }

            const today = new Date();
            const sixMonthsLater = new Date(today);
            sixMonthsLater.setMonth(today.getMonth() + 6);

            // 👉 use UTC-safe boundaries
            fetchShifts({
                companyId: companyIdNum.toString(), // was enterprise.companyId (could be UUID in prod)
                token: enterprise.sevenshift, // your 7shifts token
                start: toUtcDay(today), // e.g. 2025-08-29T00:00:00Z
                end: toUtcDayEnd(sixMonthsLater), // e.g. 2026-02-28T23:59:59Z
            });
        }
    }, [enterprise, isModalOpen, profile?.sevenshiftUserId]);

    useEffect(() => {
        if (!scheduleData.length) return;
        if (profile?.sevenshiftUserId) {
            const uid = Number(profile.sevenshiftUserId);
            setUserScheduleData(scheduleData.filter((shift) => Number(shift.user_id) === uid));
        }
    }, [scheduleData, profile?.sevenshiftUserId]);

    const events = useMemo(() => {
        return userScheduleData.map((item) => ({
            id: item.id.toString(),
            title: `${item?.user_name}`,

            start: item.start,
            end: item.end,
            className: "custom-event",
        }));
    }, [userScheduleData]);

    if (isPending && !userScheduleData.length) {
        return (
            <div className="w-full h-full flex items-center justify-center">
                <p>Chargement...</p>
            </div>
        );
    }

    return (
        <>
            <AddsevenshiftModalUserIdAdmin
                setIsOpen={setModalOpen}
                isOpen={isModalOpen}
                enterpriseId={enterprise?.id || ""}
                sevenshiftUserIdUsed={enterprise?.sevenshiftUserId || ""}
                userId={id}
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
