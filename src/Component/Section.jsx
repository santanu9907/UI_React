import React from "react";
import Nav from "./Nav";
import Hero from "./Hero";

function section(props) {
  return (
    <div>
      <Nav />
      <Hero users={props.users} />
    </div>
  );
}

export default section;
