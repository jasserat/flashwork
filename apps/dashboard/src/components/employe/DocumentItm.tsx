import React from 'react';
import Download from '../../assets/icons/Download';
import Delete from '../../assets/icons/Delete';

type TProps = {
  title: string;
};

const DocumentItm = ({ title }: TProps) => {
  return (
    <div className="bg-white border-b flex items-center justify-between w-full py-5 px-4 text-grey-scale-900 font-normal font-Nunito text-xs ">
      <span>{title}</span>
      <div className="flex items-center justify-center gap-3">
        <span className="mouse-over cursor-pointer rounded-lg flex items-center justify-center bg-primary-500 w-8 h-8">
          <Download className="[&>path]:stroke-[#fff]" />
        </span>
        <span className="mouse-over cursor-pointer rounded-lg flex items-center justify-center bg-error w-8 h-8">
          <Delete />
        </span>
      </div>
    </div>
  );
};

export default DocumentItm;
