const SummaryBox = ({ title, amount, type, icon, sv_status }) => {
  return (
    <div className="flex-1 items-center justify-between p-4 rounded-xl shadow-sm bg-white">
      {/* title and icon */}
      <div className="flex gap-1">
        <p className="text-[11px] text-3xl text-gray-400 mb-1">{icon}</p>
        <p className="text-[11px] text-3xl text-gray-400 mb-1">{title}</p>
      </div>

      <h2
        className={`text-lg font-semibold ${
          type === "in"
            ? "text-green-500"
            : type === "out"
              ? "text-red-500"
              : "text-gray-800"
        }`}
      >
        {amount}
      </h2>

      <p>{sv_status}</p>
    </div>
  );
};

export default SummaryBox;
