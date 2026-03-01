import { SvgType } from "../../../packages/types/SvgType";

const BlockedIcon = ({ ...props }: SvgType) => {
    return (
        <svg
            {...props}
            width="28"
            height="28"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            {/* Red rounded square */}
            <rect
                x="5"
                y="5"
                width="90"
                height="90"
                rx="15"
                ry="15"
                stroke="#FF3B3B"
                strokeWidth="10"
                fill="none"
            />

            {/* Exclamation mark vertical line */}
            <rect x="47" y="25" width="6" height="40" rx="3" fill="#000000" />

            {/* Dot */}
            <circle cx="50" cy="75" r="5" fill="#000000" />
        </svg>
    );
};

export default BlockedIcon;
