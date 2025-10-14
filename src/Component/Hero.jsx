import React from "react";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";

function Hero(props) {
  return (
    <div className="w-full h-[88vh]  flex">
      <LeftSection />
      <RightSection users={props.users} />
    </div>
  );
}

export default Hero;
