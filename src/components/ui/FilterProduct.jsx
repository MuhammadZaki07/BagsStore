function FilterProduct() {
  return (
    <div className="flex items-center gap-5">
      <div className="flex items-center gap-2 cursor-pointer">
        <span className="w-8 h-8 border rounded-full flex items-center justify-center">
          <div className="w-6 h-6 rounded-full bg-black"></div>
        </span>
        <span className="text-6xl font-general">All Collection</span>
      </div>
      <div className="flex items-center gap-2 cursor-pointer">
        <span className="w-8 h-8 border rounded-full"></span>
        <span className="text-6xl font-general font-light">New Collection</span>
      </div>
      <div className="flex items-center gap-2 cursor-pointer">
        <span className="w-8 h-8 border rounded-full"></span>
        <span className="text-6xl font-general font-light">
          Poppular Collection
        </span>
      </div>
    </div>
  );
}

export default FilterProduct;
