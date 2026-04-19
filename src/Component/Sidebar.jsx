
import { LuBookLock } from "react-icons/lu";
import { PiSignInBold } from "react-icons/pi";
import { Link } from "react-router";

const Sidebar = () => {

  

  return (
    <div className="bg-white py-4 px-4 shadow-sm rounded-lg min-h-screen">

      {/* LOGO */}
      <Link
        className="flex items-center justify-center"
        to="/"
      >
        <img
          src="/logo.png"
          alt="logo"
          className="h-20 w-60 object-cover"
        />
      </Link>

      <p className="text-center mt-4 text-xs text-gray-400 font-bold mb-8">
        DAILY LEDGER
      </p>

      {/* ACCOUNTS */}
      <div className="flex items-center justify-between pt-4 ">
        <p className="text-[14px] text-gray-400">ACCOUNTS</p>

        <Link
          to="account"
          className="text-[14px] text-gray-400 border rounded px-2"
        >
          +
        </Link>
      </div>

      {/* SIGN IN */}
      <div className="bg-white flex items-center justify-center gap-3 shadow-sm rounded py-2.5 px- mt-100">
        <PiSignInBold className="text-gray-800" />
        <Link className="text-xs font-medium text-gray-800">
          SIGN IN WITH GOOGLE
        </Link>
      </div>

      {/* FOOTER */}
      <div className="flex mt-8 items-center gap-3 text-gray-800">
        <LuBookLock />
        <p>Personal Ledger</p>
      </div>

    </div>
  );
};

export default Sidebar;