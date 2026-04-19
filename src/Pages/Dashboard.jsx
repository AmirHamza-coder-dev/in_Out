import { useState } from "react";
import { MdArrowCircleUp } from "react-icons/md";
import { CiCirclePlus, CiWallet } from "react-icons/ci";
import { Link } from "react-router";
import SummaryBox from "../Component/Summarybox";

const Dashboard = () => {
  const [active, setActive] = useState("all");

  return (
    <div className="px-6">
      <div className="flex justify-between items-center">
        <div className="text-xs font-bold text-gray-400"> TOTAL SUMMARY</div>

        {/* FILTER BUTTONS */}
        <div className="flex p-1.5 bg-white rounded gap-2">
          <button
            onClick={() => setActive("all")}
            className={`text-xs px-4 py-2 rounded font-bold transition 
          ${active === "all" ? "bg-black text-white" : "bg-gray-100 text-gray-500"}`}
          >
            ALL ACCOUNTS
          </button>

          <button
            onClick={() => setActive("active")}
            className={`text-xs px-4 py-2 rounded font-bold transition 
          ${active === "active" ? "bg-black text-white" : "bg-gray-100 text-gray-500"}`}
          >
            ACTIVE ACCOUNTS
          </button>
        </div>


        
      </div>
      {/* ======================================================================================== */}

      {/* SUMMARY BOX */}
      <div className=" w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3 flex gap-4 mt-4">
        <SummaryBox
          icon={<MdArrowCircleUp />}
          title="Total In"
          amount="TK 0.00"
          type="in"
          
        />

        <SummaryBox
          icon={<MdArrowCircleUp />}
          title="Total Out"
          amount="TK 0.00"
          type="out"
        />

        <SummaryBox
          icon={<CiWallet />}
          title="Net Balance"
          amount="TK 0.00"
          type="balance"
        />
      </div>
      {/* TITLE + BUTTON */}
      <div className="mt-10 mb-3.5 flex justify-between col-span-1 md:col-span-3 w-full">
        <div className="flex gap-2 items-center">
          <p className="text-lg md:text-xl font-bold text-gray-800">Savings</p>
          <span className="text-[9px] md:text-[12px] text-gray-400 px-2 py-0.5 rounded-md bg-gray-200">
            SAVINGS
          </span>
        </div>

        <Link
          to="/"
          className="flex gap-1 items-center px-3 py-2 md:px-4 md:py-2.5 bg-black text-white text-[10px] md:text-sm rounded"
        >
          <CiCirclePlus className="text-sm md:text-lg" />
          NEW ENTRY
        </Link>
      </div>

      {/* TABLE */}
      <div className="col-span-1 md:col-span-3">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
          {/* HEADER */}
          <div className="bg-gray-100 text-gray-500 text-xs md:text-sm font-medium px-4 py-3">
            <ul className="grid grid-cols-4 list-none">
              <li>DATE</li>
              <li>RECEIVED</li>
              <li>SPENT</li>
              <li>REMARK</li>
            </ul>
          </div>

          {/* EMPTY STATE */}
          <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
            No transactions recorded.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
