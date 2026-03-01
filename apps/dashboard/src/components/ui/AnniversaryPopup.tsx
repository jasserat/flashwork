"use client";

import Logo from "@/assets/icons/Logo";
import { useEffect, useState } from "react";
import SimpleBtn from "./buttons/SimpleBtn";

type AnniversaryPopupProps = {
    isOpen: boolean;
    onClose: () => void;
    enterpriseName: string;
};

const AnniversaryPopup = ({ isOpen, onClose, enterpriseName }: AnniversaryPopupProps) => {
    const [visible, setVisible] = useState(isOpen);

    useEffect(() => {
        setVisible(isOpen);
    }, [isOpen]);

    const handleClose = () => {
        setVisible(false);
        onClose();
    };

    return (
        <div className="z-50">
            {visible && (
                <>
                    <div className="fixed z-[99999] inset-0 bg-[#27A376] bg-opacity-40 blur-2xl" />
                    <div className="fixed top-0 right-0 left-0 z-[9999999] flex justify-center items-center w-full h-[calc(100%-1rem)] max-h-full overflow-y-auto overflow-x-hidden">
                        <div className="relative p-4 w-full max-w-2xl max-h-full">
                            <div className="relative bg-white flex flex-col items-center gap-6 rounded-[24px] px-7 py-6 shadow">
                                <div className="flex items-center justify-center">
                                    <Logo />
                                </div>
                                <h2 className="text-lg font-bold text-center">
                                    🎉 Félicitations !
                                </h2>
                                <p className="text-center text-sm text-gray-700">
                                    Nous vous remercions pour votre engagement depuis 1 an chez{" "}
                                    <strong>{enterpriseName}</strong>.
                                    <br />
                                    Votre contribution est précieuse pour nous !
                                </p>

                                <SimpleBtn style="black" title="Merci !" onClick={handleClose} />
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default AnniversaryPopup;
