import { BiDollar, BiHeart } from "react-icons/bi";
import FilterProduct from "../ui/FilterProduct";
import { BsBag } from "react-icons/bs";

function ProductList() {
  return (
    <div className="py-10 px-5 w-full">
      <FilterProduct />
      <div className="grid grid-cols-3 gap-3 py-10">
        {Array.from({ length: 9 }).map((item, i) => (
          <div key={i + 1} className="relative w-full h-[500px] rounded-2xl bg-coklat p-5 overflow-hidden">
            <div className="flex justify-between">
              <div className="flex flex-col gap-1">
                <h1 className="font-general text-2xl">Hobo Small</h1>
                <span className="flex items-center gap-1 font-general text-lg">
                  <BiDollar />
                  195.00 CAD
                </span>
              </div>

              <div className="flex items-center gap-2">
                {[BiHeart, BsBag].map((Icon, i) => (
                  <div
                    key={i}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-white cursor-pointer hover:bg-slate-100 hover:scale-110 transition-all duration-200 ease-in-out"
                  >
                    <Icon size={25} />
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
              <img
                src="/assets/images/bag-1.png"
                alt="Bag"
                loading="lazy"
                className="w-[70%] scale-250 mx-auto"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
