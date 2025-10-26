import { BiHeart, BiUser } from "react-icons/bi";
import { CardCols } from "./CardNav";
import { BsBag, BsBagCheckFill } from "react-icons/bs";
import { CircleNavComponent } from "./CircleNavComponent";
import { MdMenu } from "react-icons/md";

function Navbar() {
  return (
    <nav className="w-full h-16 py-3">
      <div className="flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <CircleNavComponent>
            <MdMenu size={18} className="text-black" />
          </CircleNavComponent>
        </div>

        <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-2">
          <BsBagCheckFill size={30} className="text-black" />
          <h1 className="text-black font-semibold text-xl">
            BagsStore
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <CircleNavComponent>
            <BiHeart size={18} className="text-black" />
          </CircleNavComponent>
          <CircleNavComponent>
            <BsBag size={18} className="text-black" />
          </CircleNavComponent>
          <CircleNavComponent>
            <BiUser size={18} className="text-black" />
          </CircleNavComponent>
        </div>
      </div>
      <div className="px-4 mt-4 w-full">
        <div className="grid grid-cols-12 gap-3">
          <CardCols colSpan={1}>Men</CardCols>
          <CardCols colSpan={1}>Women</CardCols>
          <CardCols colSpan={1}>Children</CardCols>
          <CardCols colSpan={1}>Brand</CardCols>
          <CardCols colSpan={1}>New</CardCols>
          <CardCols colSpan={1}>Popular</CardCols>
          <CardCols colSpan={4} type={"search"} />
          <CardCols colSpan={1}>About</CardCols>
          <CardCols colSpan={1}>FAQs</CardCols>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
