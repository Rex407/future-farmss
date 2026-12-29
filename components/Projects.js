"use client";
import { useState } from "react";
import { PROJECTS } from "../data/site";

const cats = ["All", ...new Set(PROJECTS.map((p) => p.cat))];
export default function Projects() {
  const [f, setF] = useState("All");
  return (
    <>
      <div className="filters">
        {cats.map((c) => <button key={c} className={f === c ? "on" : ""} onClick={() => setF(c)}>{c}</button>)}
      </div>
      <div className="grid3" id="gallery">
        {PROJECTS.map((p, i) => (f === "All" || f === p.cat) && (
          <article className="card proj" key={p.title}>
            <div className="ph" style={{ "--img": `url(/images/project-${i + 1}.jpg)` }}><span className="tag">{p.cat}</span></div>
            <div className="pad"><h3>{p.title}</h3><p>{p.text}</p></div>
          </article>
        ))}
      </div>
    </>
  );
}
