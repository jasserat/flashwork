import React from "react";
import { SvgType } from "../../../packages/types/SvgType";

const Login = ({ ...props }: SvgType) => {
  return (
    <svg
      {...props}
      width="24"
      height="25"
      viewBox="0 0 24 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15.8125 12.3203H3.77148"
        stroke="#9E9E9E"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.8848 9.4043L15.8128 12.3203L12.8848 15.2363"
        stroke="#9E9E9E"

        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.50391 7.68731V6.75431C8.50391 4.71931 10.1529 3.07031 12.1889 3.07031H17.0729C19.1029 3.07031 20.7479 4.71531 20.7479 6.74531V17.8853C20.7479 19.9203 19.0979 21.5703 17.0629 21.5703H12.1779C10.1489 21.5703 8.50391 19.9243 8.50391 17.8953V16.9533"
        stroke="#9E9E9E"

        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Login;
