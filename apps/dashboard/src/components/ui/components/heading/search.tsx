"use client";
import cn from "classnames";
import { useRef } from "react";
import { ISearchInputHeading } from "./interfaces";
import { SearchIcon } from "@/assets/icons/components/search";

export const SearchInputHeading = ({
  callback,
  timeout_value = 2000,
}: ISearchInputHeading) => {
  const ref = useRef<HTMLDivElement | null>(null);

  let timeout: ReturnType<typeof setTimeout>;

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    ref.current?.setAttribute("data-loading", "true");
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      ref.current?.setAttribute("data-loading", "false");
      callback(e);
    }, timeout_value);
  };

  return (
    <div
      ref={ref}
      data-loading="false"
      className={cn(
        "px-5 py-[13px] rounded-xl",
        "flex items-center gap-3",
        "bg-grey-scale-50",
        "w-[380px]",
        '[&[data-loading="true"]_[aria-label="search"]]:hidden',
        '[&[data-loading="true"]_[aria-label="loading"]]:block'
      )}
    >
      <SearchIcon
        aria-label="search"
        className={cn("size-5 stroke-grey-scale-400 fill-none")}
      />
      <span
        aria-label="loading"
        className={cn(
          "loading loading-spinner loading-sm text-primary-500 hidden"
        )}
      />
      <input
        onChange={onChangeHandler}
        type="text"
        className={cn(
          "B-M font-normal flex-1",
          "text-grey-scale-900 placeholder:text-grey-scale-400",
          "bg-transparent",
          "outline-none"
        )}
        placeholder="Rechercher"
      />
    </div>
  );
};
