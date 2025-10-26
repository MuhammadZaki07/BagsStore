import { BiSearch } from "react-icons/bi";

export const CardCols = ({ colSpan, children, status, type }) => {
  const colsSpan = {
    1: "col-span-1",
    2: "col-span-2",
    3: "col-span-3",
    4: "col-span-4",
    5: "col-span-5",
    6: "col-span-6",
    7: "col-span-7",
    8: "col-span-8",
    9: "col-span-9",
  };

  if (type === "search") {
    return (
      <div
        className={`${colsSpan[colSpan]} bg-coklat h-12 rounded-xl flex items-center overflow-hidden relative`}
      >
        <input
          type="text"
          placeholder="Search..."
          className="flex-1 h-full bg-coklat placeholder:text-black/70 text-black/70 px-4 focus:outline-none"
        />
        <button className="absolute h-10 w-10 flex justify-center items-center rounded-full text-white right-1 cursor-pointer hover:scale-105">
          <BiSearch size={20} color="black"/>
        </button>
      </div>
    );
  }

  return (
    <div
      className={`${colsSpan[colSpan]} font-general bg-coklat h-12 rounded-xl flex items-center justify-center cursor-pointer hover:scale-105 ease-in-out duration-300 transition-transform`}
    >
      {children}
    </div>
  );
};
