"use client";

import classNames from "classnames";
import Link from "next/link";
import { useState } from "react";
import Logo from "../../assets/icons/Logo";

interface WelcomePopupProps {
    entrepriseName: string;
    isOpen: boolean;
    setIsOpen: (value: boolean) => void;
}

const WelcomePopup = ({ entrepriseName, setIsOpen, isOpen }: WelcomePopupProps) => {
    const [isChecked, setIsChecked] = useState(false);

    // useEffect(() => {
    //     const hasAccepted = localStorage.getItem("fw_welcome_accepted");
    //     if (!hasAccepted) {
    //         setIsOpen(true);
    //     }
    // }, []);

    const handleAccept = () => {
        localStorage.setItem("fw_welcome_accepted", "true");
        localStorage.setItem(
            "fw_welcome_policy_agreed",
            JSON.stringify({ agreed: true, date: new Date().toISOString() })
        );
        setIsOpen(false);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed z-[999999] inset-0 bg-black bg-opacity-50 flex items-center justify-center px-4">
            <div className="bg-white rounded-2xl shadow-lg max-w-xl w-full p-6 flex flex-col gap-6">
                <div className="flex justify-center">
                    <Logo />
                </div>

                <div>
                    <h2 className="text-xl font-bold text-center mb-2">Bienvenue sur Flashwork!</h2>
                    <p className="text-sm text-gray-700">
                        Nous te remercions de travaillé pour <strong>{entrepriseName}</strong>.
                        <br />
                        <br />
                        Sur cette plateforme, tu pourras faire les actions suivantes :
                        <ul className="list-disc list-inside mt-2">
                            <li>Suivre l'actualité de ton entreprise</li>
                            <li>Consulter tes documents importants</li>
                            <li>Communiquer avec ton responsable de manière confidentiel</li>
                            <li>Suivre les formations attribuées à ton poste</li>
                        </ul>
                        <br />
                        Avant de commencer, merci de prendre connaissance de notre politique de
                        confidentialité et des conditions d’utilisation.
                        <br />
                        <br />
                        Vos données sont stockées de manière sécurisée et utilisées uniquement dans
                        le cadre de nos activités internes.
                    </p>
                </div>

                <label className="flex flex-wrap items-start gap-2 text-sm">
                    <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={(e) => setIsChecked(e.target.checked)}
                        className="mt-1"
                    />
                    <span>
                        J’ai lu et j’accepte{" "}
                        <Link
                            href="/politique-de-confidentialite"
                            target="_blank"
                            className="text-blue-500 underline"
                        >
                            la Politique de confidentialité
                        </Link>{" "}
                        et{" "}
                        <Link
                            href="/conditions-generales-utilisation"
                            target="_blank"
                            className="text-blue-500 underline"
                        >
                            les Conditions générales d’utilisation
                        </Link>
                        .
                    </span>
                </label>

                <button
                    onClick={handleAccept}
                    disabled={!isChecked}
                    className={classNames(
                        "font-bold font-Nunito",
                        "text-sm",
                        "w-[200px]",
                        "rounded-[10px]",
                        "py-3",
                        "mouse-over",
                        "bg-grey-scale-900 text-white",
                        !isChecked && "opacity-50"
                    )}
                >
                    Commencer
                </button>
            </div>
        </div>
    );
};

export default WelcomePopup;
