import React from "react";
import SeasonDropdown from "./SeasonDropdown";

type Props = {
  title: string;
};

const SeasonHeader: React.FC<Props> = ({ title }) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
      <h2 className="text-xl md:text-2xl font-semibold text-[#f013ac] tracking-tight relative uppercase">
        {title}
        <div className="absolute -bottom-2 w-24 h-1 bg-gradient-to-r from-[#f013ac] to-black rounded-full" />
      </h2>

      <div className="mt-8 md:mt-0">
        <SeasonDropdown />
      </div>
    </div>
  );
};

export default SeasonHeader;
