import React, { useRef, useState } from "react";
import Card from "./Card";

function Foreground() {
  const ref = useRef(null);
  const [selected, setSelected] = useState(null);

  const data = [
    {
      desc: "Project Proposal for Q4 Marketing Campaign.",
      filesize: "1.2mb",
      close: false,
      tag: { isOpen: true, tagTitle: "Download Now", tagColor: "green" },
    },
    {
      desc: "Employee Handbook - Updated 2025 Edition.",
      filesize: "3.4mb",
      close: false,
      tag: { isOpen: false, tagTitle: "Download Now", tagColor: "blue" },
      desc: "Financial Report: January - June 2025.",
      filesize: "2.1mb",
      close: false,
      tag: { isOpen: false, tagTitle: "Download Now", tagColor: "green" },
    },
    {
      desc: "Design Assets for Mobile App UI.",
      filesize: "850kb",
      close: false,
      tag: { isOpen: true, tagTitle: "Download Now", tagColor: "green" },
    },
    {
      desc: "Meeting Minutes: Product Launch Planning.",
      filesize: "600kb",
      close: false,
      tag: { isOpen: false, tagTitle: "Download Now", tagColor: "blue" },
    },
  ];
  return (
    <div ref={ref} className="fixed top-0 left-0 z-[3] w-full h-full flex gap-10 flex-wrap p-5 ">
      {data.map((item, index) => {
        return <Card key={index} data={item} reference={ref} />;
      })}
    </div>
  );
}

export default Foreground;