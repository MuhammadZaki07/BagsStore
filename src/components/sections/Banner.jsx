"use client";
import { motion, useReducedMotion } from "framer-motion";
import { BsArrowDownRight, BsArrowRight } from "react-icons/bs";

function Banner() {
  const shouldReduceMotion = useReducedMotion();

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: "easeOut" },
    },
  };
  
  return (
    <div className="mt-16 px-4 w-full">
      <motion.div
        className="bg-coklat mt-3 p-5 rounded-xl font-general relative overflow-hidden w-full h-[550px]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.img
          src="/assets/images/bag-1.png"
          alt="gambar"
          className="absolute left-1/2 -bottom-60 -translate-x-1/2 w-[48%] h-auto object-contain -rotate-20 z-2"
          initial={{ opacity: 0, y: 40, rotate: -10 }}
          animate={{
            opacity: 1,
            y: [0, -20, 0],
            rotate: [-20, -18, -22, -20],
          }}
          transition={{
            opacity: { duration: 0.8, ease: "easeOut" },
            y: {
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            },
            rotate: {
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        />

        <motion.h1
          className="absolute -bottom-7 left-1/2 -translate-x-1/2 font-bold text-[210px] text-transparent bg-clip-text tracking-wider uppercase
          bg-gradient-to-b from-black/25 to-black/5 select-none whitespace-nowrap pointer-events-none leading-none z-1"
          variants={fadeInUp}
          transition={{ delay: 0.3, duration: 1 }}
        >
          Promotion Bag
        </motion.h1>

        <div className="relative z-20 w-full">
          {/* 🏷️ NAKAMOTO */}
          <motion.div
            className="absolute left-0 top-10"
            variants={fadeInUp}
            transition={{ delay: 0.4, duration: 0.9 }}
          >
            <h1 className="font-general font-semibold text-8xl uppercase tracking-[40px]">
              NAKAMOTO
            </h1>
          </motion.div>

          {/* 🇯🇵 Made in Jepang */}
          <motion.div
            className="absolute left-0 top-40"
            variants={fadeInUp}
            transition={{ delay: 0.6, duration: 0.9 }}
          >
            <p className="font-general font-light text-4xl uppercase tracking-[20px]">
              Made In Jepang
            </p>
          </motion.div>

          {/* 📜 Deskripsi & Tombol */}
          <div className="relative flex flex-col gap-10">
            <motion.div
              className="flex items-start gap-5 absolute -right-135 top-10"
              variants={fadeInUp}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <BsArrowDownRight
                size={45}
                color="black"
                className="font-light"
              />
              <p className="text-2xl text-left uppercase w-2/4">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. In,
                doloremque?
              </p>
            </motion.div>

            <motion.div
              className="right-45 top-40 absolute"
              variants={fadeInUp}
              transition={{ delay: 1, duration: 0.8 }}
            >
              <motion.button
                className="border-2 border-black/[.5] rounded-full flex justify-center items-center gap-2 p-3 w-[250px] h-16 text-2xl cursor-pointer bg-white hover:bg-white/[.5] transition-all duration-200 ease-in-out hover:scale-105"
                whileHover={{ scale: shouldReduceMotion ? 1 : 1.05 }}
                whileTap={{ scale: shouldReduceMotion ? 1 : 0.95 }}
              >
                Start Shopping <BsArrowRight />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Banner;
