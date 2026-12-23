import React from "react";
export const illustrations = [
  <div className="screen">
    <b>◈　Document assistant</b>
    <hr />
    <main>
      <span>
        Documents
        <br />
        <i>▤　Policy.pdf</i>
        <br />
        ▤　Guide.docx
        <br />
        ▤　Brief.pptx
        <br />
        ▤　Scan.pdf
      </span>
      <span>
        What does the policy cover?
        <div>
          <i>✧　Answer</i>
          <br />
          The policy covers document access and retention. <i>[1]</i>
        </div>
        <i>↳　Policy.pdf　·　p. 2</i>
      </span>
    </main>
    <hr />
    Ask about your documents　　　　　　　　 ↑
  </div>,
  <div className="screen">
    <b>Course tracker</b>　　　　　　　　　　 ♢ Alerts
    <hr />
    <main>
      <span>
        Courses
        <br />
        <i>Algorithms</i>
        <br />
        Databases
        <br />
        Networks
      </span>
      <div>
        GPA by semester
        <svg viewBox="0 0 200 110" style={{ height: "17cqw" }}>
          <path stroke="#613141" d="M0 20H200M0 50H200M0 80H200" />
          <path
            fill="#f7385c33"
            stroke="#ff758a"
            strokeWidth="3"
            d="M0 87L43 42 88 56 134 25 171 35 200 8V110H0"
          />
        </svg>
      </div>
    </main>
    <hr />
    Database assignment　　　　　　　　<i>Due tomorrow</i>
  </div>,
  <div className="screen">
    <b>Sample analysis</b>　　　　　　　　　　 <i>YOLOv8n</i>
    <hr />
    <svg viewBox="0 0 320 125">
      <filter id="noise">
        <feTurbulence baseFrequency=".055" numOctaves="4" />
      </filter>
      <rect width="320" height="125" fill="#66283d" />
      <rect width="320" height="125" filter="url(#noise)" opacity=".58" />
      <path
        d="M40 52Q55 97 76 60T105 88"
        stroke="#371321"
        fill="none"
        strokeWidth="6"
      />
      <path d="M211 47l38-14 22 23-14 32-34-13Z" fill="#401522" />
      <g fill="none" stroke="#ffb197">
        <rect x="30" y="36" width="86" height="65" />
        <rect x="200" y="28" width="82" height="67" />
      </g>
      <g fill="white" fontSize="12">
        <text x="30" y="31">
          Fiber
        </text>
        <text x="200" y="23">
          Fragment
        </text>
      </g>
    </svg>
    <hr />
    Particle count　　　　　　　　　　　 Size estimate
  </div>,
  <div className="screen">
    <b>Workflow testing</b>　　　　　　　　　<i>Selenium</i>
    <hr />
    <main>
      <span>
        Test suites
        <br />
        <i>▾　UI flows</i>
        <br />　 Banking
        <br />　 Fraud
        <br />
        ▸　Unit tests
      </span>
      <div>
        Execution sequence
        <hr />
        <i>01　</i> Open workflow
        <br />
        <i>02　</i> Perform UI action
        <br />
        <i>03　</i> Validate response
      </div>
    </main>
    <hr />7 suites　　　 30 automated tests　　　 10 unit tests
  </div>,
];
