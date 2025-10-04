import React from "react";
import { FaRegFileAlt } from "react-icons/fa";
import { LuDownload } from "react-icons/lu";
import { IoClose } from "react-icons/io5";
import { motion } from "framer-motion";

// card component ke andar hai ye sab
// icon
// Text
// footer
//    data
//    tag

function Card({ data, reference }) {
  return (
    <motion.div
      drag
      dragConstraints={reference}
      whileDrag={{ scale: 1.1 }}
      dragElastic={0.1}
      dragTransition={{ bounceStiffness: 100, bounceDamping: 30 }}
      className="flex-shirnk-0 relative w-60 h-70 rounded-[45px] bg-zinc-900/90 text-white py-10 px-8 overflow-hidden shadow-lg border-2 border-transparent transition hover:border-green-200 hover:shadow-[0_0_20px_4px_rgba(34,255,0,0.7)]"
    >
      <FaRegFileAlt />
      <p className="text-sm mt-5 leading-none font-semibold">{data.desc}</p>
      <div className=" footer absolute bottom-0  w-full left-0">
        <div className="flex  items-center px-8 py-3 justify-between mb-3">
          <h5>{data.filesize}</h5>
          <span className="w-5 h-5 bg-zinc-300 rounded-full flex justify-center items-center">
            {data.close ? (
              <IoClose size=".8rem" color="#000" />
            ) : (
              <LuDownload size=".8rem" color="#000" />
            )}
          </span>
        </div>
        {data.tag.isOpen && (
          <div
            className={`tag w-full  py-4 ${
              data.tag.tagColor === "blue" ? "bg-blue-600" : "bg-green-600"
            } flex items-center justify-center`}
          >
            <h3 className=" text-sm font-semibold ">{data.tag.tagTitle}</h3>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default Card;
