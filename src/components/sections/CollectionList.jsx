import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

function CollectionList() {
  return (
    <div className="w-full px-5 py-10 relative">
      <div className="flex items-center justify-between">
        <h1 className="font-general text-5xl">Collection List</h1>
        <div className="flex items-center gap-5 text-2xl">
          <button className="text-slate-500 cursor-not-allowed">
            <BsArrowLeft />
          </button>
          <span>1/7</span>
          <button className="cursor-pointer">
            <BsArrowRight />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 my-10 relative">
        <div className="w-full h-[500px] rounded-2xl overflow-hidden relative group cursor-pointer">
          <img
            src="/assets/images/cosmopolitan.jpg"
            alt="cosmopolitan"
            loading="lazy"
            className="w-full h-full object-cover grayscale transition-all duration-500 ease-in-out group-hover:grayscale-0 group-hover:scale-105"
          />

          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0">
            <div className="flex flex-col gap-2 justify-center items-center text-white">
              <h1 className="text-4xl font-general font-light">Cosmopolitan</h1>
              <span className="text-sm opacity-90">18 Items</span>
              <button className="w-32 h-10 mt-2 rounded-full bg-white text-black flex items-center justify-center transition-all duration-300 ease-in-out hover:bg-slate-100 hover:scale-105 group-hover:grayscale-0">
                View All
              </button>
            </div>
          </div>
        </div>
        <div className="w-full h-[500px] rounded-2xl overflow-hidden relative group cursor-pointer">
          <img
            src="/assets/images/chelsea.jpg"
            alt="cosmopolitan"
            loading="lazy"
            className="w-full h-full object-cover grayscale transition-all duration-500 ease-in-out group-hover:grayscale-0 group-hover:scale-105"
          />

          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0">
            <div className="flex flex-col gap-2 justify-center items-center text-white">
              <h1 className="text-4xl font-general font-light">Cosmopolitan</h1>
              <span className="text-sm opacity-90">18 Items</span>
              <button className="w-32 h-10 mt-2 rounded-full bg-white text-black flex items-center justify-center transition-all duration-300 ease-in-out hover:bg-slate-100 hover:scale-105 group-hover:grayscale-0">
                View All
              </button>
            </div>
          </div>
        </div>
        <div className="w-full h-[500px] rounded-2xl overflow-hidden relative group cursor-pointer">
          <img
            src="/assets/images/city.jpg"
            alt="cosmopolitan"
            loading="lazy"
            className="w-full h-full object-cover grayscale transition-all duration-500 ease-in-out group-hover:grayscale-0 group-hover:scale-105"
          />

          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0">
            <div className="flex flex-col gap-2 justify-center items-center text-white">
              <h1 className="text-4xl font-general font-light">Cosmopolitan</h1>
              <span className="text-sm opacity-90">18 Items</span>
              <button className="w-32 h-10 mt-2 rounded-full bg-white text-black flex items-center justify-center transition-all duration-300 ease-in-out hover:bg-slate-100 hover:scale-105 group-hover:grayscale-0">
                View All
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CollectionList;
