import React from "react";
import { format, addDays, subDays } from "date-fns";

interface DateSettingProps {
  viewDate: Date;
  setViewDate: (date: Date) => void;
}

export const DateSetting: React.FC<DateSettingProps> = ({ viewDate, setViewDate }) => {
  return (
    <div className="flex gap-2 items-center mb-4">
      <button onClick={() => setViewDate(subDays(viewDate, 1))}  
      className="px-3 py-1 bg-gray-200 rounded ">Prev</button>
      <span className="font-medium" >{format(viewDate, "yyyy-MM-dd")}</span>
        
      <input
        type="date"
        className="border rounded px-2 py-1"
        value={format(viewDate, "yyyy-MM-dd")}
        onChange={(e) => setViewDate(new Date(e.target.value))}
      />
      <button onClick={() => setViewDate(addDays(viewDate, 1))} className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300">Next</button>
      {/* <button onClick={() => setViewDate(new Date())}   className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">Today</button> */}
    </div>
  );
};
