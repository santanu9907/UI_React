import React from "react";
import Section from "./Component/section";

function App() {
  const users = [
    {
      img: "https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974",
      bio: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur suscipit adipisci harum ut, itaque excepturi minus aperiam nihil ipsa et voluptates aspernatur quaerat natus eos.",
      tag: "Satisfied",
    },
    {
      img: "https://images.unsplash.com/photo-1498758536662-35b82cd15e29?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
      bio: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur suscipit adipisci harum ut, itaque excepturi minus aperiam nihil ipsa et voluptates aspernatur quaerat natus eos.",
      tag: "Unsatisfied",
    },
    {
      img: "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
      bio: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur suscipit adipisci harum ut, itaque excepturi minus aperiam nihil ipsa et voluptates aspernatur quaerat natus eos.",
      tag: "Satisfied",
    },
    {
      img: "https://images.unsplash.com/photo-1600275669439-14e40452d20b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTV8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
      bio: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur suscipit adipisci harum ut, itaque excepturi minus aperiam nihil ipsa et voluptates aspernatur quaerat natus eos.",
      tag: "Undeserved",
    },
  ];
  return (
    <div className="w-full h-screen px-10">
      <Section users={users} />
    </div>
  );
}

export default App;
