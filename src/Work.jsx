import React, { useRef } from "react";
import { illustrations } from "./Illustrations";
function Project({ project, index, ink }) {
  const { title, summary, highlight, stack, why, how, features, outcomes } =
    project;
  const ref = useRef(null);
  const visual = (
    <div className="visual" aria-hidden="true" style={{ "--ink": ink }}>
      {illustrations[index]}
    </div>
  );
  return (
    <article>
      {visual}
      <div>
        <small>
          0{index + 1}
          {index === 0 ? " / Flagship" : ""}
        </small>
        <h3>{title}</h3>
        <p>
          {summary} <strong>{highlight}</strong>
        </p>
        <div className="tag">
          {stack
            .split(/, | and /)
            .slice(0, 4)
            .join("　·　")}
        </div>
        <button
          aria-label={"View Details for " + title}
          onClick={() => {
            ref.current.showModal();
            ref.current.scrollTop = 0;
          }}
        >
          View Details　<em>↗</em>
        </button>
      </div>
      <dialog
        ref={ref}
        aria-labelledby={"title" + index}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div>
          <button
            aria-label="Close project"
            onClick={() => ref.current.close()}
          >
            ×
          </button>
          <small>Project 0{index + 1}</small>
          <h3 id={"title" + index}>{title}</h3>
          <p>{summary}</p>
          {visual}
          <div className="tag">Illustrative interface</div>
          {Object.entries({
            "Why I built it": why,
            "How I built it": how,
            "Technology stack": stack,
            "Key features": features,
          }).map(([name, text]) => (
            <React.Fragment key={name}>
              <h4>{name}</h4>
              <p>{text}</p>
            </React.Fragment>
          ))}
          <h4>
            {index ? "Outcomes" : "Results on the project evaluation set"}
          </h4>
          <ul>
            {outcomes.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </dialog>
    </article>
  );
}
export default function Work({ projects, inks }) {
  return projects.map((project, index) => (
    <Project
      key={project.title}
      project={project}
      index={index}
      ink={inks[index]}
    />
  ));
}
