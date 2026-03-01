import { SvgType } from "../../../packages/types/SvgType";
import React from "react";

const Plus = ({ ...props }: SvgType) => {
  return (
    <svg
      {...props}
      width="21"
      height="20"
      viewBox="0 0 21 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.4987 3.33398C10.9589 3.33398 11.332 3.70708 11.332 4.16732V15.834C11.332 16.2942 10.9589 16.6673 10.4987 16.6673C10.0385 16.6673 9.66536 16.2942 9.66536 15.834V4.16732C9.66536 3.70708 10.0385 3.33398 10.4987 3.33398Z"
        fill="white"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.83203 10.0007C3.83203 9.54041 4.20513 9.16732 4.66536 9.16732H16.332C16.7923 9.16732 17.1654 9.54041 17.1654 10.0007C17.1654 10.4609 16.7923 10.834 16.332 10.834H4.66536C4.20513 10.834 3.83203 10.4609 3.83203 10.0007Z"
        fill="white"
      />
    </svg>
  );
};

export default Plus;
