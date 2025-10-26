import { BiPackage } from "react-icons/bi";
import { BsArrowUpRight, BsBag } from "react-icons/bs";

function SupportSection() {
  return (
    <div className="py-10 px-5 w-full">
      <h1 className="text-center text-6xl font-general">We Supported By</h1>
      <div className="grid grid-cols-3 gap-2 mt-14">
        {Array.from({ length: 3 }).map((item, i) => (
          <div
            key={i + 1}
            className="w-full h-[225px] flex justify-center items-center rounded-2xl bg-coklat p-5"
          >
            <div className="flex flex-col gap-3">
              <BiPackage size={70} className="mx-auto" />
              <div className="font-general text-center mx-auto">
                <h1 className="uppercase text-4xl">Express Delivery</h1>
                <p className="w-3/4 mx-auto">
                  DHL Expres delivery worldwide from our bag company
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 mt-16 gap-3">
        <div className="w-full h-[900px] rounded-4xl overflow-hidden bg-coklat relative">
          <img
            src="/assets/bags/Bag-coklat.jpg"
            alt="Tas Hitam"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-0 left-0 right-0 z-10 p-6">
            <div className="flex justify-between items-start gap-2">
              <h1 className="font-general text-3xl text-black max-w-sm font-light leading-tight">
                Lorem ipsum dolor sit amet consectetur Lorem ipsum dolor sit
                amet.
              </h1>
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white cursor-pointer">
                <BsArrowUpRight className="text-black" />
              </div>
              {/* <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white cursor-pointer">
                <BsBag className="text-black" />
              </div> */}
            </div>
          </div>
        </div>

        <div className="w-full h-[900px] rounded-4xl overflow-hidden bg-coklat relative">
          <img
            src="/assets/bags/tas-putih.jpg"
            alt="Tas Putih"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-0 left-0 right-0 z-10 p-6">
            <div className="flex justify-between items-start gap-2">
              <h1 className="font-general text-3xl text-black max-w-sm font-light leading-tight">
                Lorem ipsum dolor sit amet consectetur Lorem ipsum dolor sit
                amet.
              </h1>
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white cursor-pointer">
                <BsArrowUpRight className="text-black" />
              </div>
              {/* <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white cursor-pointer">
                <BsBag className="text-black" />
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SupportSection;
