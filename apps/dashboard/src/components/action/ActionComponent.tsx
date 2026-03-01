import BlockedIcon from "@/assets/icons/BlockIcon";
import classNames from "classnames";
import Clock from "../../assets/icons/Clock";
import Delete from "../../assets/icons/Delete";
import Edit from "../../assets/icons/Edit";
import View from "../../assets/icons/View";

type TProps = {
    detailFn?: () => void;
    signFn?: () => void;
    editFn?: () => void;
    deleteFn?: () => void;
    sevenShiftsFn?: () => void;
    handleRestrictUser?: () => void;
};

const ActionComponent = ({
    deleteFn,
    signFn,
    detailFn,
    editFn,
    sevenShiftsFn,
    handleRestrictUser,
}: TProps) => {
    const items = [
        {
            icon: <View />,
            color: "bg-primary-500",
            fn: detailFn,
            title: "Voir les détails",
        },
        {
            icon: <Edit />,
            color: "bg-blue",
            fn: editFn,
            title: "Modifier",
        },
        {
            icon: <Delete />,
            color: "bg-red",
            fn: deleteFn,
            title: "Supprimer",
        },
        {
            icon: <Clock />,
            color: "bg-orange",
            fn: signFn,
            title: "Horaires",
        },
        // {
        //     icon: <SevenShifts />,
        //     color: "bg-white",
        //     fn: sevenShiftsFn,
        //     title: "mettre à jour 7Shifts",
        // },
        {
            icon: <BlockedIcon />,
            color: "bg-white",
            fn: handleRestrictUser,
            title: "Restreindre",
        },
    ];

    return (
        <div className="w-full flex items-center justify-start gap-2">
            {items
                .filter((item) => item.fn)
                .map((item, i) => (
                    <div
                        key={i}
                        onClick={item.fn}
                        className={classNames("p-2 rounded-xl mouse-over", item.color)}
                        title={item.title}
                    >
                        {item.icon}
                    </div>
                ))}
        </div>
    );
};

export default ActionComponent;
