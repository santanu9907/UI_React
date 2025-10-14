import React from "react";
import { BsArrowRight } from "react-icons/bs";

function Card(props) {
  return (
    <div className="h-full w-[320px] rounded-2xl overflow-hidden shrink-0">
      <div className=" w-full relative ">
        <img
          src={props.img}
          alt="pic"
          className="w-full h-[40.5rem] object-cover  "
        />
        <div className="absolute  w-full h-full rounded-2xl inset-0 px-8 pt-10 pb-18 flex flex-col justify-between overflow-hidden">
          <div>
            <h2 className="w-[45px] h-[45px]  bg-white rounded-full flex items-center justify-center">
              {props.id + 1}
            </h2>
          </div>
          <div>
            <p className="text-white font-semibold">{props.bio}</p>
            <div className="pt-20 flex justify-between">
              <button className="bg-blue-600 px-8 text-lg py-2 rounded-full text-white">
                {props.tag}
              </button>
              <button className="bg-blue-600 px-3 text-lg py-3 rounded-full text-white">
                <BsArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
