import React from "react";

export const Sidebar = () => {
  return (
    <div className="w-80 bg-sidebar p-5 flex flex-col justify-between h-full">
      <div className="flex-1">
        <div className="p-2">
          <div className="flex gap-2 border border-gray-200 border-solid text-gray-200 p-2 rounded-sm w-max text-sm items-center cursor-pointer">
            New chat
          </div>
        </div>

        <div className="flex flex-col mt-7">
          <h1 className="text-sm text-gray-300 font-bold p-2">
            Your recent chats
          </h1>

          <div className="flex flex-col gap-3 mt-7"></div>
        </div>
      </div>

      <div className="flex flex-col gap-1 p-3">
        <span className="text-gray-400 text-xs">Designed & Developed by</span>
        <hr className="border border-gray-500 border-solid w-10" />
        <span className="text-gray-400 text-xs">Sathyaprakash Reddy.K</span>
      </div>
    </div>
  );
};
