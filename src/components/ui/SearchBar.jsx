import { Search } from "lucide-react";
import React from "react";

function SearchBar() {
  return (
    <div className="bg-bg rounded-lg text-lg w-full md:w-auto flex font-semibold  items-center gap-2 px-4 py-3 shadow-sm">
      <input
        type="text"
        className="w-full outline-0"
        placeholder="Search somthing.."
      />
      <span className=" relative">
        <Search size={28} />
      </span>
    </div>
  );
}

export default SearchBar;
