import React from "react";
import Card from "./Card";

function RightSection(props) {
  return (
    <div
      id="right"
      className=" flex gap-10 w-[calc(100%-400px)] overflow-x-auto  h-full px-10 py-6"
    >
      {props.users.map(function (elem, idx) {
        return <Card id={idx} img={elem.img} bio={elem.bio} tag={elem.tag} />;
      })}
    </div>
  );
}

export default RightSection;
