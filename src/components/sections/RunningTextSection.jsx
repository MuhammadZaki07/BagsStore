"use client"
import ScrollVelocity from "../ui/ScrollVelocity/ScrollVelocity";

function RunningTextSection() {
  return (
    <div className="py-10 w-full px-5">
      <div className="w-full h-60 rounded-2xl flex justify-center items-center bg-coklat overflow-hidden relative">
        <ScrollVelocity
          texts={["'Get 20%' Off Coupons 'Bag20'", "'Get 20%' Off Coupons 'Bag20'"]}
          velocity={100}
          className="custom-scroll-text"
        />
    </div>
    </div>
  );
}

export default RunningTextSection;
