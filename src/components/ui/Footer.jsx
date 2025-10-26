import { BsArrowRight } from "react-icons/bs";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <div className="w-full px-5 pb-10">
      <div className="rounded-4xl bg-coklat p-5 relative">
        <div className="flex justify-between">
          <div className="w-full h-full p-5 flex flex-col gap-10 items-start">
            <div className="max-w-lg">
              <h1 className="font-general text-2xl">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet
                saepe minus quo dignissimos voluptatem doloremque? Lorem ipsum
                dolor sit amet.
              </h1>
              <div className="relative mt-5">
                <input
                  type="text"
                  placeholder="Enter your email here"
                  className="w-full max-w-sm h-14 text-xl rounded-full border border-slate-900/[.5] p-6 pr-16 text-slate-900 font-general outline-none"
                />
                <span className="cursor-pointer absolute top-4 right-38">
                  <BsArrowRight color="black" className="text-2xl" />
                </span>
              </div>
              <div className="flex gap-2 items-center mt-5">
                <input
                  type="radio"
                  name="agree"
                  className="w-7 h-7 cursor-pointer rounded-full"
                />
                <label htmlFor="agree" className="text-xl">
                  I have read and agree to bagsstore privacy policy
                </label>
              </div>
              <div className="flex gap-5 items-center mt-12">
                <img
                  src="/assets/bank/Mastercard.png"
                  alt="Visa"
                  loading="lazy"
                  className="w-20"
                />
                <img
                  src="/assets/bank/visa.png"
                  alt="Visa"
                  loading="lazy"
                  className="w-20"
                />
                <img
                  src="/assets/bank/Paypal.png"
                  alt="Paypal"
                  loading="lazy"
                  className="w-20"
                />
              </div>
            </div>
          </div>
          <div className="w-full h-full p-5">
            <div className="flex flex-col gap-25">
              <div className="grid grid-cols-2 gap-20 pl-10">
                <div className="">
                  <h2 className="font-general font-medium text-xl mb-2">
                    Menu
                  </h2>
                  <ul className="list-none space-y-1.5 font-general">
                    <li>Men</li>
                    <li>Women</li>
                    <li>Children</li>
                    <li>Brand</li>
                    <li>New</li>
                    <li>Poppular</li>
                  </ul>
                </div>
                <div className="">
                  <h2 className="font-general font-medium text-xl mb-2">
                    Support
                  </h2>
                  <ul className="list-none space-y-1.5 font-general">
                    <li>Shipping & Returns</li>
                    <li>FAQs</li>
                    <li>Help & Conditions</li>
                    <li>Abouts</li>
                    <li>Contact</li>
                  </ul>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="grid grid-cols-3 gap-3">
                  <div className="w-10 h-10 border border-slate-600/[.5] cursor-pointer rounded-lg flex justify-center items-center">
                    <FaInstagram className="text-slate-800" />
                  </div>
                  <div className="w-10 h-10 border border-slate-600/[.5] cursor-pointer rounded-lg flex justify-center items-center">
                    <FaFacebook className="text-slate-800" />
                  </div>
                  <div className="w-10 h-10 border border-slate-600/[.5] cursor-pointer rounded-lg flex justify-center items-center">
                    <FaLinkedin className="text-slate-800" />
                  </div>
                </div>
                <a
                  href="#top"
                  className="bg-white hover:bg-slate-100 px-5 py-2.5 border border-slate-700/[0.5] cursor-pointer rounded-lg flex items-center justify-center text-xl"
                >
                  <button className="cursor-pointer">Back to top</button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
