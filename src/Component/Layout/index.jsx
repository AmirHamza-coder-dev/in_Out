import React, { useState } from "react";
import Sidebar from "../Sidebar";
import { Outlet } from "react-router";
import { GoSidebarCollapse } from "react-icons/go";

const Layout = () => {
  const [open, setOpen] = useState(true);
  const [accounts, setAccounts] = useState([]);

  return (
    <div className="flex">

      {/* SIDEBAR */}
      <div
        className={`transition-all duration-300 ${
          open ? "w-[320px]" : "w-0 overflow-hidden"
        }`}
      >
        <Sidebar 
          accounts={accounts} 
          setAccounts={setAccounts}
        />
      </div>

      {/* MAIN */}
      <div className="flex-1">

        {/* TOP BAR */}
        <div className="bg-white shadow-sm p-3 flex items-center gap-5.5">
          <GoSidebarCollapse
            onClick={() => setOpen(!open)}
            className="text-2xl cursor-pointer"
          />
       <span className=" text-gray-800 font-bold">Daily Ledger</span> </div>

        {/* PAGE CONTENT */}
        <div className="p-4">
          <Outlet context={{ accounts, setAccounts }} />
        </div>

      </div>
    </div>
  );
};

export default Layout;