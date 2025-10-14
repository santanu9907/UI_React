import React from "react";
import { BsArrowUpRight } from "react-icons/bs";

function LeftSection() {
  return (
    <div className=" h-full w-[400px]    flex flex-col justify-between">
      <div>
        <h2 className="text-6xl font-bold mb-10 pt-12 leading-tight">
          Prospective
          <br /> customar <br /> segmentation
        </h2>
        <p className="font-semibold text-gray-500">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minima,
          aperiam eligendi alias id suscipit impedit Lorem ipsum dolor sit amet
          consectetur adipisicing elit. Esse, obcaecati!
        </p>
      </div>
      <div>
        <BsArrowUpRight className="text-3xl font-bold" />
      </div>
    </div>
  );
}

export default LeftSection;
