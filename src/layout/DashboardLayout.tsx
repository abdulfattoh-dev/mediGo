import { memo } from "react";
import Sidebar from "./components/Sidebar";
import { Outlet } from "react-router-dom";
import avatar from "../shared/assets/Avatar.png";

const DashboardLayout = () => {
  return (
    <div>
      <header className="flex bg-[#2A313A] text-white h-[70px] justify-end items-center pr-6 gap-2.5">
        <div>
          <img src={avatar} alt="" />
        </div>
        <div>
          <p className="font-semibold text-[14px]">Superadmin</p>
          <p className="text-xs">+998914760101</p>
        </div>
      </header>
      <div className="flex ml-6 mr-9 mt-9.5 mb-6 gap-9">
        <Sidebar />
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default memo(DashboardLayout);
