"use client";
import { useState } from "react";
// Intro: envelope (tap seal) -> framed card with photo strip -> full invitation.
// Stages: 0 envelope, 1 envelope opening, 2 framed card, 3 details.
const SHOTS = ["50% 74%", "50% 86%", "46% 96%"]; // crops of the couple artwork, one per strip frame
export default function Gate({ hero, children }) {
  const [stage, setStage] = useState(0);
  const openEnvelope = () => {
    if (stage) return;
    setStage(1);
    setTimeout(() => setStage(2), 1400);
  };
  if (stage === 3) {
    return (
      <>
        <header className="hero">
          <div className="poster"><div className="hero-text">{hero}</div></div>
        </header>
        <div className="reveal">{children}</div>
      </>
    );
  }
  if (stage === 2) {
    return (
      <section className="scene card-scene">
        <div className="frame">
          <i className="slot" />
          <div className="strip-clip">
            <div className="strip">
              {SHOTS.map((p) => <span key={p} style={{ backgroundPosition: p }} />)}
            </div>
          </div>
          <div className="frame-text">{hero}</div>
        </div>
        <button className="btn open late" onClick={() => setStage(3)}>View invitation</button>
      </section>
    );
  }
  return (
    <section className={`scene env-scene${stage ? " opening" : ""}`}>
      <div className="envelope">
        <div className="flap" />
        <button className="seal" onClick={openEnvelope} aria-label="Open the invitation">
          <span>A<em>&amp;</em>J</span>
        </button>
      </div>
      <p className="tap">Tap the seal to open</p>
    </section>
  );
}
