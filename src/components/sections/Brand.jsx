import Image from "next/image";

function Brand() {
  return (
    <div className="px-4 w-full mt-20 py-5">
      <h1 className="text-center text-5xl font-light">We Support By</h1>
      <div className="w-full grid grid-cols-4 gap-5 mt-10 mb-5">
        <div className="w-full bg-coklat rounded-4xl flex justify-center items-center h-40">
          <Image
            src="/assets/brand-logo/Nike.svg"
            width={180}
            height={180}
            alt="NIKE"
            loading="lazy"
          />
        </div>
        <div className="w-full bg-coklat rounded-4xl flex justify-center items-center h-40">
          <Image
            src="/assets/brand-logo/Gucci.svg"
            width={180}
            height={180}
            alt="GUCCI"
            loading="lazy"
          />
        </div>
        <div className="w-full bg-coklat rounded-4xl flex justify-center items-center h-40">
          <Image
            src="/assets/brand-logo/Puma.svg"
            width={180}
            height={180}
            alt="PUMA"
            loading="lazy"
          />
        </div>
        <div className="w-full bg-coklat rounded-4xl flex justify-center items-center h-40">
          <Image
            src="/assets/brand-logo/Adidas.svg"
            width={180}
            height={180}
            alt="ADIDAS"
            loading="lazy"
          />
        </div>
        <div className="w-full bg-coklat rounded-4xl flex justify-center items-center h-40">
          <Image
            src="/assets/brand-logo/Crocs.svg"
            width={180}
            height={180}
            alt="NIKE"
            loading="lazy"
          />
        </div>
        <div className="w-full bg-coklat rounded-4xl flex justify-center items-center h-40">
          <Image
            src="/assets/brand-logo/Nike.svg"
            width={180}
            height={180}
            alt="NIKE"
            loading="lazy"
          />
        </div>
        <div className="w-full bg-coklat rounded-4xl flex justify-center items-center h-40">
          <Image
            src="/assets/brand-logo/Gucci.svg"
            width={180}
            height={180}
            alt="GUCCI"
            loading="lazy"
          />
        </div>
        <div className="w-full bg-coklat rounded-4xl flex justify-center items-center h-40">
          <Image
            src="/assets/brand-logo/Puma.svg"
            width={180}
            height={180}
            alt="PUMA"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}

export default Brand;
