import React from 'react';
import './App.css';

const specs = [
  ['Speed range', '6,000 – 12,000 rpm'],
  ['Relative centrifugal force', 'up to 7,000 g at top speed'],
  ['Rotor', 'fixed angle, 6 × 1.5 mL / 2 mL tubes'],
  ['Motor', 'low voltage DC'],
  ['Housing', 'ABS shell, aluminium rotor'],
  ['Noise', 'under 55 dB by design'],
  ['Size', 'desktop, about the size of a lunchbox'],
];

const steps = [
  ['Load the tubes', 'Samples go into the rotor in pairs, opposite each other, so the load stays balanced.'],
  ['Close and spin', 'The lid switch arms the motor. Speed ramps up over about fifteen seconds.'],
  ['Separation', 'Denser particles move out towards the tube wall, lighter liquid stays near the centre.'],
  ['Stop', 'The rotor brakes back to a stop and the tubes come out separated.'],
];

const safety = [
  ['Lid switch', 'The motor cannot run with the lid open.'],
  ['Emergency stop', 'A front button cuts power to the motor.'],
  ['Speed limit', 'The controller refuses to go past the set ceiling.'],
  ['Low voltage', 'The whole build runs from a 12 V supply.'],
];

const phases = [
  ['Problem', 'Our school lab had no way to show density separation in practice, only in diagrams.'],
  ['Research', 'I read up on centrifuge geometry, rotor balance and the RCF formula.'],
  ['Design', 'Rotor, housing and lid were drawn in SolidWorks.'],
  ['Prototype', 'Printed and assembled the housing, fitted the motor and the controller.'],
  ['Testing', 'Ran water samples and checked that the rotor stays balanced at speed.'],
];

export default function App() {
  return (
    <div className="mc">
      <style>{`
        .mc{--ink:#16222b;--muted:#5b6b76;--line:#dbe3e8;--bg:#f6f8f9;--accent:#1d6b63;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:var(--ink);background:#fff;line-height:1.6}
        .mc *{box-sizing:border-box}
        .mc a{color:var(--accent)}
        .mc .wrap{max-width:960px;margin:0 auto;padding:0 24px}
        .mc header{border-bottom:1px solid var(--line);background:#fff;position:sticky;top:0;z-index:5}
        .mc .bar{display:flex;align-items:center;justify-content:space-between;height:60px}
        .mc .mark{font-weight:600;letter-spacing:-.01em}
        .mc nav a{margin-left:22px;font-size:14px;color:var(--muted);text-decoration:none}
        .mc nav a:hover{color:var(--ink)}
        .mc .hero{padding:64px 0 48px;border-bottom:1px solid var(--line);background:var(--bg)}
        .mc .eyebrow{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
        .mc h1{font-size:44px;line-height:1.1;letter-spacing:-.02em;margin:14px 0 18px;max-width:640px}
        .mc .lede{font-size:18px;color:#33424c;max-width:600px;margin:0}
        .mc .who{margin-top:26px;font-size:14px;color:var(--muted)}
        .mc section{padding:56px 0;border-bottom:1px solid var(--line)}
        .mc h2{font-size:26px;letter-spacing:-.01em;margin:0 0 8px}
        .mc .sub{color:var(--muted);margin:0 0 28px;max-width:620px}
        .mc .cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px}
        .mc .cols3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
        .mc .item{border:1px solid var(--line);border-radius:8px;padding:18px 18px 16px;background:#fff}
        .mc .item h3{font-size:16px;margin:0 0 6px}
        .mc .item p{margin:0;font-size:15px;color:#43525c}
        .mc .num{display:block;font-size:12px;color:var(--accent);letter-spacing:.12em;margin-bottom:8px}
        .mc table{width:100%;border-collapse:collapse;font-size:15px}
        .mc th,.mc td{text-align:left;padding:11px 0;border-bottom:1px solid var(--line);vertical-align:top}
        .mc th{font-weight:500;color:var(--muted);width:44%}
        .mc .note{border-left:3px solid var(--accent);background:#f2f7f6;padding:14px 16px;font-size:14.5px;color:#33424c;margin:26px 0 0}
        .mc ul.plain{margin:0;padding-left:18px;color:#43525c}
        .mc ul.plain li{margin-bottom:8px}
        .mc .chart{border:1px solid var(--line);border-radius:8px;padding:18px;margin-top:26px}
        .mc .chart figcaption{font-size:13px;color:var(--muted);margin-top:10px}
        .mc footer{padding:40px 0 56px;font-size:14px;color:var(--muted)}
        .mc footer a{text-decoration:none}
        @media(max-width:760px){.mc h1{font-size:32px}.mc .cols,.mc .cols3{grid-template-columns:1fr}.mc nav a{margin-left:14px;font-size:13px}}
      `}</style>

      <header>
        <div className="wrap bar">
          <span className="mark">Mini Centrifuge</span>
          <nav>
            <a href="#about">About</a>
            <a href="#how">How it works</a>
            <a href="#specs">Specs</a>
            <a href="#results">Results</a>
            <a href="#safety">Safety</a>
          </nav>
        </div>
      </header>

      <div className="hero">
        <div className="wrap">
          <span className="eyebrow">School project, 2026</span>
          <h1>A small centrifuge for the school lab</h1>
          <p className="lede">
            I built a desktop centrifuge that separates small samples for lab demonstrations.
            It takes six 1.5 mL tubes, spins them up to 12,000 rpm, and stops itself when the lid opens.
          </p>
          <p className="who">Designed and built by Kerolos Michelle, Giza, Egypt.</p>
        </div>
      </div>

      <section id="about">
        <div className="wrap">
          <h2>Why this project</h2>
          <p className="sub">
            Our lab could show density separation on paper but had nothing to spin a sample with. A full size
            centrifuge is far too expensive for a school, so the goal was the smallest machine that still
            demonstrates the physics honestly.
          </p>
          <div className="cols">
            <div>
              <h3 style={{fontSize:'16px',margin:'0 0 8px'}}>What it does</h3>
              <ul className="plain">
                <li>Separates a small liquid sample by density</li>
                <li>Runs off a 12 V supply, so it is safe on a school bench</li>
                <li>Fits in a school bag and sets up in under a minute</li>
                <li>Shows centripetal force, rotor balance and settling speed in one demo</li>
              </ul>
            </div>
            <div>
              <h3 style={{fontSize:'16px',margin:'0 0 8px'}}>What it is not</h3>
              <ul className="plain">
                <li>Not a certified laboratory instrument</li>
                <li>Not built for clinical or diagnostic samples</li>
                <li>A prototype: tolerances are printed-part tolerances</li>
                <li>Supervised use only, in a classroom</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="how">
        <div className="wrap">
          <h2>How it works</h2>
          <p className="sub">Four steps, in the order they happen on the bench.</p>
          <div className="cols">
            {steps.map(function (s, i) {
              return (
                <div className="item" key={s[0]}>
                  <span className="num">STEP {i + 1}</span>
                  <h3>{s[0]}</h3>
                  <p>{s[1]}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="specs">
        <div className="wrap">
          <h2>Specifications</h2>
          <p className="sub">Design targets, the numbers the build was sized around.</p>
          <table>
            <tbody>
              {specs.map(function (r) {
                return (
                  <tr key={r[0]}>
                    <th scope="row">{r[0]}</th>
                    <td>{r[1]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section id="results">
        <div className="wrap">
          <h2>Results</h2>
          <p className="sub">
            I did not have calibrated instruments, so the figures below come from the design calculations and
            the SolidWorks simulation. They describe how the machine is meant to behave, not a lab measurement.
          </p>
          <div className="cols">
            <div>
              <table>
                <tbody>
                  <tr><th scope="row">Spin-up to 10,000 rpm</th><td>about 15 s (simulated)</td></tr>
                  <tr><th scope="row">Braking to stop</th><td>about 15 s (simulated)</td></tr>
                  <tr><th scope="row">RCF at 12,000 rpm</th><td>about 7,000 g (calculated)</td></tr>
                  <tr><th scope="row">Rotor balance</th><td>holds at speed with paired tubes</td></tr>
                  <tr><th scope="row">Noise</th><td>target under 55 dB, not measured</td></tr>
                </tbody>
              </table>
            </div>
            <figure className="chart" style={{margin:0}}>
              <svg viewBox="0 0 320 180" width="100%" height="180" role="img" aria-label="Intended speed profile over one run">
                <line x1="34" y1="150" x2="308" y2="150" stroke="#c9d4da" />
                <line x1="34" y1="10" x2="34" y2="150" stroke="#c9d4da" />
                <text x="6" y="20" fontSize="9" fill="#5b6b76">12k</text>
                <text x="10" y="154" fontSize="9" fill="#5b6b76">0</text>
                <text x="270" y="166" fontSize="9" fill="#5b6b76">60 s</text>
                <polyline
                  points="34,150 80,36 190,36 236,150"
                  fill="none"
                  stroke="#1d6b63"
                  strokeWidth="2"
                />
                <line x1="80" y1="36" x2="80" y2="150" stroke="#1d6b63" strokeDasharray="3 3" opacity="0.4" />
                <line x1="190" y1="36" x2="190" y2="150" stroke="#1d6b63" strokeDasharray="3 3" opacity="0.4" />
              </svg>
              <figcaption>Intended speed profile for one 60 second run: ramp up, hold, brake. Drawn from the design, not recorded.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="build">
        <div className="wrap">
          <h2>How it was built</h2>
          <p className="sub">The project ran in five stages over the school year.</p>
          <div className="cols3">
            {phases.map(function (p) {
              return (
                <div className="item" key={p[0]}>
                  <h3>{p[0]}</h3>
                  <p>{p[1]}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="safety">
        <div className="wrap">
          <h2>Safety</h2>
          <p className="sub">A spinning rotor is the whole risk, so every guard is on the motor, not on the user.</p>
          <div className="cols">
            {safety.map(function (s) {
              return (
                <div className="item" key={s[0]}>
                  <h3>{s[0]}</h3>
                  <p>{s[1]}</p>
                </div>
              );
            })}
          </div>
          <p className="note">
            Built for classroom demonstrations under a teacher's supervision. If you want to copy the design,
            check the rotor and lid parts yourself first.
          </p>
        </div>
      </section>

      <footer id="contact">
        <div className="wrap">
          <strong style={{color:'#16222b'}}>Kerolos Michelle</strong>
          <p style={{margin:'6px 0 0'}}>
            Questions about the build: <a href="mailto:kerolosmichelle171@gmail.com">kerolosmichelle171@gmail.com</a>
            {' · '}
            <a href="https://github.com/kerolosmichelle">GitHub</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
