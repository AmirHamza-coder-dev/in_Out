import React from "react";
import Button from "./Button"; 

const UserAdd = ({ name, category, onEdit, onDelete }) => {
  return (
    <li className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100 mb-2 list-none shadow-sm">
      <div className="flex flex-col">
        <span className="text-sm font-semibold text-gray-700">{name}</span>
        <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">{category}</span>
      </div>
      <div className="flex gap-2">
        <Button onClick={onEdit} className="text-[10px] px-3 py-1 w-auto h-auto!  hover:bg-green-600">EDIT</Button>
        <Button onClick={onDelete} className="text-[10px] px-3 py-1 w-auto h-auto! hover:bg-red-600">DELETE</Button>
      </div>
    </li>
  );
};

export default UserAdd;